import json
import mimetypes
import os
import re
import sqlite3
import uuid
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse


ROOT = Path(__file__).parent
DB_PATH = ROOT / "kemego.db"
PORT = int(os.environ.get("PORT", "8000"))


def connect():
    db = sqlite3.connect(DB_PATH, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def now():
    return datetime.now(timezone.utc)


def init_db():
    with connect() as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS sailings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                origin TEXT NOT NULL,
                destination TEXT NOT NULL,
                depart_at TEXT NOT NULL,
                arrive_at TEXT NOT NULL,
                ship TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'on_time',
                meals INTEGER NOT NULL DEFAULT 0,
                wifi INTEGER NOT NULL DEFAULT 0
            );
            CREATE TABLE IF NOT EXISTS seats (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                sailing_id INTEGER NOT NULL REFERENCES sailings(id) ON DELETE CASCADE,
                label TEXT NOT NULL,
                cabin_class TEXT NOT NULL,
                price INTEGER NOT NULL CHECK(price >= 0),
                booking_id TEXT,
                hold_until TEXT,
                UNIQUE(sailing_id, label)
            );
            CREATE TABLE IF NOT EXISTS bookings (
                id TEXT PRIMARY KEY,
                sailing_id INTEGER NOT NULL REFERENCES sailings(id),
                phone TEXT NOT NULL,
                passenger_name TEXT NOT NULL,
                document TEXT NOT NULL,
                seats TEXT NOT NULL,
                total INTEGER NOT NULL,
                payment_method TEXT,
                status TEXT NOT NULL DEFAULT 'held',
                created_at TEXT NOT NULL,
                refund_amount INTEGER NOT NULL DEFAULT 0
            );
            """
        )
        if db.execute("SELECT COUNT(*) FROM sailings").fetchone()[0] == 0:
            seed_data(db)


def seed_data(db):
    base = now().astimezone().replace(hour=8, minute=0, second=0, microsecond=0)
    trips = [
        ("Aktau", "Kuryk", "Caspian Star", 3, 12500, True, True),
        ("Kuryk", "Aktau", "Caspian Star", 3, 12500, True, True),
        ("Aktau", "Bautino", "Sea Breeze", 5, 18900, True, False),
        ("Bautino", "Aktau", "Sea Breeze", 5, 18900, True, False),
        ("Aktau", "Kuryk", "Tulpar", 4, 9900, False, True),
    ]
    for day in range(1, 8):
        for index, (origin, destination, ship, hours, price, meals, wifi) in enumerate(trips):
            depart = base + timedelta(days=day, hours=index % 3 * 3)
            if (day + index) % 4 == 0:
                status = "delayed"
            else:
                status = "on_time"
            cursor = db.execute(
                """INSERT INTO sailings
                   (origin, destination, depart_at, arrive_at, ship, status, meals, wifi)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    origin,
                    destination,
                    depart.isoformat(),
                    (depart + timedelta(hours=hours)).isoformat(),
                    ship,
                    status,
                    int(meals),
                    int(wifi),
                ),
            )
            sailing_id = cursor.lastrowid
            seat_rows = []
            for row in range(1, 5):
                seat_rows.append((sailing_id, "A" + str(row), "Кресло", price))
                seat_rows.append((sailing_id, "B" + str(row), "Комфорт", price + 8500))
            for cabin in range(1, 5):
                seat_rows.append((sailing_id, "C" + str(cabin), "Каюта", price + 22000))
            db.executemany(
                "INSERT INTO seats (sailing_id, label, cabin_class, price) VALUES (?, ?, ?, ?)",
                seat_rows,
            )


def sailing_dict(db, row):
    occupied = db.execute(
        """SELECT COUNT(*) FROM seats
           WHERE sailing_id = ? AND booking_id IS NOT NULL AND
           (hold_until IS NULL OR hold_until > ?)""",
        (row["id"], now().isoformat()),
    ).fetchone()[0]
    return {
        **dict(row),
        "meals": bool(row["meals"]),
        "wifi": bool(row["wifi"]),
        "duration_hours": round(
            (datetime.fromisoformat(row["arrive_at"]) - datetime.fromisoformat(row["depart_at"])).total_seconds()
            / 3600,
            1,
        ),
        "available": max(0, 24 - occupied),
    }


class AppHandler(BaseHTTPRequestHandler):
    server_version = "KemeGo/1.0"

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length > 100_000:
                raise ValueError("Request body is too large")
            return json.loads(self.rfile.read(length) or b"{}")
        except (ValueError, json.JSONDecodeError):
            raise ValueError("Некорректный JSON")

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        query = {key: values[0] for key, values in parse_qs(parsed.query).items()}
        try:
            if path == "/api/sailings":
                self.get_sailings(query)
            elif path.startswith("/api/sailings/") and path.endswith("/seats"):
                self.get_seats(path.split("/")[3])
            elif path == "/api/tickets":
                self.get_tickets(query.get("phone", ""))
            elif path == "/api/admin":
                self.get_admin()
            elif path.startswith("/api/"):
                self.send_json({"error": "Не найдено"}, 404)
            else:
                self.serve_static(path)
        except (ValueError, sqlite3.Error) as exc:
            self.send_json({"error": str(exc)}, 400)

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            data = self.read_json()
            if path == "/api/bookings":
                self.create_booking(data)
            elif path == "/api/pay":
                self.pay(data)
            elif path.startswith("/api/tickets/") and path.endswith("/refund"):
                self.refund(path.split("/")[3])
            elif path == "/api/sailings":
                self.create_sailing(data)
            elif path.startswith("/api/sailings/") and path.endswith("/status"):
                self.update_status(path.split("/")[3], data)
            elif path == "/api/otp":
                phone = self.clean_phone(data.get("phone", ""))
                self.send_json({"sent": True, "demo_code": "246810", "phone": phone})
            else:
                self.send_json({"error": "Не найдено"}, 404)
        except (ValueError, sqlite3.Error) as exc:
            self.send_json({"error": str(exc)}, 400)

    def get_sailings(self, query):
        sql = "SELECT * FROM sailings WHERE 1=1"
        args = []
        for field in ("origin", "destination"):
            if query.get(field):
                sql += " AND " + field + " = ?"
                args.append(query[field])
        if query.get("date"):
            sql += " AND substr(depart_at, 1, 10) = ?"
            args.append(query["date"])
        if query.get("class"):
            sql += " AND id IN (SELECT sailing_id FROM seats WHERE cabin_class = ?)"
            args.append(query["class"])
        if query.get("meals") == "true":
            sql += " AND meals = 1"
        if query.get("wifi") == "true":
            sql += " AND wifi = 1"
        sort = query.get("sort", "time")
        if sort == "price":
            sql += " ORDER BY (SELECT MIN(price) FROM seats WHERE sailing_id=sailings.id), depart_at"
        elif sort == "duration":
            sql += " ORDER BY (julianday(arrive_at)-julianday(depart_at)), depart_at"
        else:
            sql += " ORDER BY depart_at"
        with connect() as db:
            rows = db.execute(sql, args).fetchall()
            result = []
            for row in rows:
                item = sailing_dict(db, row)
                item["price"] = db.execute(
                    "SELECT MIN(price) FROM seats WHERE sailing_id = ?", (row["id"],)
                ).fetchone()[0]
                result.append(item)
            ports = [
                row["port"]
                for row in db.execute(
                    "SELECT origin AS port FROM sailings UNION SELECT destination FROM sailings ORDER BY port"
                ).fetchall()
            ]
        self.send_json({"sailings": result, "ports": ports})

    def get_seats(self, sailing_id):
        with connect() as db:
            rows = db.execute(
                "SELECT label, cabin_class, price, booking_id, hold_until FROM seats WHERE sailing_id=? ORDER BY label",
                (sailing_id,),
            ).fetchall()
            seats = []
            for row in rows:
                active = row["booking_id"] and (
                    row["hold_until"] is None or row["hold_until"] > now().isoformat()
                )
                seats.append(
                    {
                        "label": row["label"],
                        "class": row["cabin_class"],
                        "price": row["price"],
                        "taken": bool(active),
                    }
                )
        self.send_json({"seats": seats})

    @staticmethod
    def clean_phone(phone):
        phone = re.sub(r"[^\d+]", "", str(phone))
        if not re.fullmatch(r"\+?\d{10,15}", phone):
            raise ValueError("Введите корректный номер телефона")
        return phone

    def create_booking(self, data):
        phone = self.clean_phone(data.get("phone", ""))
        name = str(data.get("name", "")).strip()
        document = str(data.get("document", "")).strip()
        seats = data.get("seats")
        try:
            sailing_id = int(data.get("sailing_id"))
        except (TypeError, ValueError):
            raise ValueError("Выберите рейс")
        if len(name) < 3 or len(name) > 100:
            raise ValueError("Укажите ФИО пассажира")
        if len(document) < 5 or len(document) > 40:
            raise ValueError("Укажите номер удостоверения или паспорта")
        if not isinstance(seats, list) or not seats or len(seats) > 4:
            raise ValueError("Выберите от 1 до 4 мест")
        seats = list(dict.fromkeys(str(seat) for seat in seats))
        if len(seats) != len(data["seats"]):
            raise ValueError("Места не должны повторяться")
        booking_id = uuid.uuid4().hex[:12].upper()
        expires = (now() + timedelta(minutes=15)).isoformat()
        with connect() as db:
            db.execute("BEGIN IMMEDIATE")
            sailing = db.execute("SELECT status FROM sailings WHERE id=?", (sailing_id,)).fetchone()
            if not sailing:
                raise ValueError("Рейс не найден")
            if sailing["status"] == "cancelled":
                raise ValueError("Этот рейс отменён и недоступен для бронирования")
            placeholders = ",".join("?" for _ in seats)
            rows = db.execute(
                "SELECT label, price FROM seats WHERE sailing_id=? AND label IN (" + placeholders + ") "
                "AND (booking_id IS NULL OR (hold_until IS NOT NULL AND hold_until <= ?))",
                [sailing_id, *seats, now().isoformat()],
            ).fetchall()
            if len(rows) != len(seats):
                raise ValueError("Некоторые места уже заняты. Обновите схему и выберите другие места")
            total = sum(row["price"] for row in rows)
            db.execute(
                """INSERT INTO bookings
                   (id, sailing_id, phone, passenger_name, document, seats, total, status, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, 'held', ?)""",
                (booking_id, sailing_id, phone, name, document, json.dumps(seats), total, now().isoformat()),
            )
            db.execute(
                "UPDATE seats SET booking_id=?, hold_until=? WHERE sailing_id=? AND label IN (" + placeholders + ")",
                [booking_id, expires, sailing_id, *seats],
            )
        self.send_json(
            {"booking_id": booking_id, "total": total, "expires_at": expires, "status": "held"},
            201,
        )

    def pay(self, data):
        booking_id = str(data.get("booking_id", ""))
        method = str(data.get("method", ""))
        if method not in ("card", "kaspi", "applepay"):
            raise ValueError("Выберите способ оплаты")
        with connect() as db:
            db.execute("BEGIN IMMEDIATE")
            booking = db.execute("SELECT * FROM bookings WHERE id=?", (booking_id,)).fetchone()
            if not booking or booking["status"] != "held":
                raise ValueError("Бронь не найдена или срок резерва истёк")
            if datetime.fromisoformat(booking["created_at"]) + timedelta(minutes=15) <= now():
                db.execute("UPDATE bookings SET status='expired' WHERE id=?", (booking_id,))
                db.execute("UPDATE seats SET booking_id=NULL, hold_until=NULL WHERE booking_id=?", (booking_id,))
                raise ValueError("Время брони истекло. Выберите места заново")
            db.execute(
                "UPDATE bookings SET status='paid', payment_method=? WHERE id=?",
                (method, booking_id),
            )
            db.execute("UPDATE seats SET hold_until=NULL WHERE booking_id=?", (booking_id,))
        self.send_json({"paid": True, "ticket_id": booking_id})

    def get_tickets(self, phone):
        if phone:
            phone = self.clean_phone(phone)
        with connect() as db:
            rows = db.execute(
                """SELECT b.*, s.origin, s.destination, s.depart_at, s.arrive_at, s.ship, s.status AS sailing_status
                   FROM bookings b JOIN sailings s ON s.id=b.sailing_id
                   WHERE b.phone=? ORDER BY b.created_at DESC""",
                (phone,),
            ).fetchall()
        self.send_json({"tickets": [dict(row) for row in rows]})

    def refund(self, ticket_id):
        with connect() as db:
            db.execute("BEGIN IMMEDIATE")
            booking = db.execute("SELECT * FROM bookings WHERE id=?", (ticket_id,)).fetchone()
            if not booking or booking["status"] != "paid":
                raise ValueError("Активный билет не найден")
            refund = int(booking["total"] * 0.8)
            db.execute(
                "UPDATE bookings SET status='refunded', refund_amount=? WHERE id=?",
                (refund, ticket_id),
            )
            db.execute("UPDATE seats SET booking_id=NULL, hold_until=NULL WHERE booking_id=?", (ticket_id,))
        self.send_json({"refunded": True, "refund_amount": refund})

    def get_admin(self):
        with connect() as db:
            sailings = db.execute(
                """SELECT s.*, (SELECT MIN(price) FROM seats WHERE sailing_id=s.id) AS price,
                   (SELECT COUNT(*) FROM bookings b WHERE b.sailing_id=s.id AND b.status='paid') AS sales
                   FROM sailings s ORDER BY depart_at"""
            ).fetchall()
            bookings = db.execute(
                """SELECT b.*, s.origin, s.destination, s.depart_at FROM bookings b
                   JOIN sailings s ON s.id=b.sailing_id ORDER BY b.created_at DESC LIMIT 50"""
            ).fetchall()
        self.send_json({"sailings": [dict(row) for row in sailings], "bookings": [dict(row) for row in bookings]})

    def create_sailing(self, data):
        required = ("origin", "destination", "depart_at", "ship")
        if any(not str(data.get(key, "")).strip() for key in required):
            raise ValueError("Заполните порты, время отправления и судно")
        try:
            depart = datetime.fromisoformat(data["depart_at"])
            duration = float(data.get("duration_hours", 3))
            price = int(data.get("price", 0))
        except (TypeError, ValueError):
            raise ValueError("Проверьте время, длительность и цену")
        if data["origin"] == data["destination"] or duration <= 0 or price <= 0:
            raise ValueError("Проверьте маршрут и цену")
        if depart <= now():
            raise ValueError("Время отправления должно быть в будущем")
        with connect() as db:
            cursor = db.execute(
                """INSERT INTO sailings
                   (origin,destination,depart_at,arrive_at,ship,status,meals,wifi)
                   VALUES (?,?,?,?,?,'on_time',?,?)""",
                (
                    data["origin"].strip(),
                    data["destination"].strip(),
                    depart.isoformat(),
                    (depart + timedelta(hours=duration)).isoformat(),
                    data["ship"].strip(),
                    int(bool(data.get("meals"))),
                    int(bool(data.get("wifi"))),
                ),
            )
            sailing_id = cursor.lastrowid
            seats = []
            for i in range(1, 9):
                seats.extend(
                    [
                        (sailing_id, "A" + str(i), "Кресло", price),
                        (sailing_id, "B" + str(i), "Комфорт", price + 8500),
                    ]
                )
            for i in range(1, 5):
                seats.append((sailing_id, "C" + str(i), "Каюта", price + 22000))
            db.executemany(
                "INSERT INTO seats (sailing_id,label,cabin_class,price) VALUES (?,?,?,?)", seats
            )
        self.send_json({"created": True, "id": sailing_id}, 201)

    def update_status(self, sailing_id, data):
        status = data.get("status")
        if status not in ("on_time", "delayed", "cancelled"):
            raise ValueError("Недопустимый статус рейса")
        with connect() as db:
            result = db.execute("UPDATE sailings SET status=? WHERE id=?", (status, sailing_id))
            if result.rowcount == 0:
                raise ValueError("Рейс не найден")
        self.send_json({"updated": True})

    def serve_static(self, path):
        if path == "/":
            file_path = ROOT / "static" / "templates" / "index.html"
        else:
            relative = Path(path.lstrip("/"))
            file_path = (ROOT / relative).resolve()
            if ROOT.resolve() not in file_path.parents:
                self.send_json({"error": "Не найдено"}, 404)
                return
        if not file_path.is_file():
            self.send_json({"error": "Не найдено"}, 404)
            return
        content_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        if content_type.startswith("text/") or content_type in ("application/javascript", "application/json"):
            content_type += "; charset=utf-8"
        body = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    init_db()
    print("KemeGo запущен: http://127.0.0.1:%s" % PORT)
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), AppHandler).serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")
