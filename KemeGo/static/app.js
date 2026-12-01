const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const state = { sailings: [], ports: [], selectedSeats: [], selectedSailing: null, booking: null, paymentMethod: "card" };
const translations = {
  kk: {
    brandTagline:"ТЕҢІЗБЕН САЯХАТТА",brandAria:"KemeGo — басты бет",navSearch:"Рейсті табу",navHow:"Бұл қалай жұмыс істейді",navCarriers:"Тасымалдаушыларға",myTickets:"Менің билеттерім",
    heroEyebrow:"ТЕҢІЗ ОЙЛАҒАННАН ЖАҚЫН",heroTitle:"Саяхатыңыз",heroTitleLine2:"теңізден",heroTitleEm:"басталады.",heroDescription:"Рейсті таңдап, өз орныңызды тауып, жаңа жағалауларға сапар шегіңіз.",heroBenefitEasy:"✦&nbsp; Ыңғайлы",heroBenefitSafe:"✦&nbsp; Қауіпсіз",heroBenefitFast:"✦&nbsp; 3 минутта",heroImageAlt:"Көгілдір теңіз бен жартасты жағалау",artCaption:"КАСПИЙ ТЕҢІЗІ · ҚАЗАҚСТАН",
    from:"ҚАЙДАН",to:"ҚАЙДА",anyPort:"Кез келген порт",swapPorts:"Порттарды ауыстыру",departureDate:"ЖӨНЕЛУ КҮНІ",passengers:"ЖОЛАУШЫЛАР",passenger1:"1 жолаушы",passenger2:"2 жолаушы",passenger3:"3 жолаушы",passenger4:"4 жолаушы",searchSailing:"Рейсті іздеу",
    yourRoute:"СІЗДІҢ БАҒЫТЫҢЫЗ",popularSailings:"Танымал рейстер",planCaspian:"Каспий теңізіне сапарды жоспарлаңыз",meals:"Тамақтану",anyClass:"Кез келген санат",seatClass:"Орын",comfortClass:"Комфорт",cabinClass:"Каюта",sortTime:"Алдымен ертерек",sortPrice:"Алдымен арзанырақ",sortDuration:"Алдымен жылдамырақ",loadingSailings:"Рейстер жүктелуде…",
    chooseRoute:"БАҒЫТЫҢЫЗДЫ ТАҢДАҢЫЗ",feelTheSea:"Теңіздің тынысын сезініңіз",findYourShore:"Өз жағалауыңызды табыңыз —",letTripBegin:"саяхатыңыз басталсын.",photoWaves:"Жағалаудағы теңіз толқындары",fromAktau:"АҚТАУДАН",towardSea:"Теңізге қарай",routeAktauKuryk:"Ақтау → Құрық&nbsp; ↗",photoBoats:"Құмды жағалаудағы шағын қайықтар",newHorizons:"ЖАҢА КӨКЖИЕКТЕР",discoverCoast:"Жағалауды зерттеңіз",routeAktauBautino:"Ақтау → Баутино&nbsp; ↗",photoCoast:"Жартасты жағалау мен көгілдір теңіз",timeForYourself:"ӨЗІҢІЗГЕ УАҚЫТ",travelLight:"Жеңіл саяхаттаңыз",routeKurykAktau:"Құрық → Ақтау&nbsp; ↗",
    benefitAllInOne:"Бәрі бір жерде",benefitAllInOneText:"Кесте, бағалар мен шарттар — іздеп әуре болмайсыз.",benefitChooseSeat:"Орынды өзіңіз таңдаңыз",benefitChooseSeatText:"Борттағы ыңғайлы класс пен орынды таңдаңыз.",benefitTicket:"Билет әрдайым жаныңызда",benefitTicketText:"Электрондық билетті ашуға немесе басып шығаруға болады.",plansChange:"Жоспар өзгеруі мүмкін. Біз жаныңыздамыз.",trackStatus:"Рейс мәртебесі мен қайтару шарттарын сайттан бақылаңыз.",viewSailings:"Рейстерді көру",footerTagline:"Теңіз ойлағаннан жақын.",footerCopyright:"© 2026 KemeGo · Демо-нұсқа",
    statusOnTime:"Кесте бойынша",statusDelayed:"Кешігуі мүмкін",statusCancelled:"Болдырылмады",availableSeats:"{count} орын",duration:"{hours} сағ жолда",mealIncluded:"♨ Тамақ бар",noMeal:"· Тамақ жоқ",fromPrice:"бастап",perPassenger:"бір жолаушыға",choose:"Таңдау",emptySailings:"Таңдалған күнге рейстер табылмады. Күнді немесе сүзгілерді өзгертіп көріңіз.",loadError:"Рейстерді жүктеу мүмкін болмады: {error}",sailingCount:"{count} рейс · бағасы {price}-ден",
    seatSelection:"ОРЫН ТАҢДАУ",selectSeat:"Орынды таңдаңыз",baggage:"Жүк: 10 кг дейінгі қол жүгі кіреді",deck:"Палуба · кеме тұмсығы ↑",selectUpTo:"{count} орынға дейін таңдаңыз",seatLegend:"Орындық",cabinLegend:"Каюта",takenLegend:"Бос емес",seatLoading:"Схема жүктелуде…",passengerName:"Жолаушының аты-жөні",passengerNamePlaceholder:"Мысалы, Айдана Сапарова",documentLabel:"ЖСН / төлқұжат нөмірі",documentPlaceholder:"12 сан немесе төлқұжат нөмірі",bookingPhone:"Билетке арналған телефон",emailOptional:"Email (міндетті емес)",bookingEmailPlaceholder:"you@example.com",selectASeat:"Орын таңдаңыз",hold15:"Орын 15 минутқа брондалады",continue:"Жалғастыру →",maxSeats:"Ең көбі {count} орын таңдауға болады",
    finalStep:"СОҢҒЫ ҚАДАМ",payTicket:"Билет ақысын төлеу",payable:"Төлем сомасы",reservedUntil:"Орын брондалған уақыт",card:"▣ Карта",kaspi:"Kaspi",applePay:"Apple Pay",demoPayment:"Демо-төлем: ақша алынбайды. Сынақ сатып алуын аяқтау үшін батырманы басыңыз.",pay:"Төлеу {amount}",holdExpired:"Брондау уақыты аяқталды",ticketReady:"БИЛЕТ ДАЙЫН",goodTrip:"Сапарыңыз сәтті болсын!",bookingConfirmed:"Бронь расталды. Билетіңізді сақтаңыз немесе отырғызу алдында басып шығарыңыз.",printPdf:"Басып шығару / PDF",ticketListButton:"Менің билеттерім",demoBoarding:"Электрондық отырғызу талоны · Билет нөмірі {id}. Бұл — нақты QR-коды жоқ демо-бронь.",passengerLabel:"Жолаушы",sailingLabel:"Рейс",seatsLabel:"Орындар",costLabel:"Құны",paid:"Төленді",refundStatus:"Қайтарылды",heldStatus:"Брондалды",expiredStatus:"Мерзімі өтті",
    accountTitle:"ЖЕКЕ КАБИНЕТ",myTicketsTitle:"Менің билеттерім",enterBookingPhone:"Брондау кезінде көрсетілген телефон нөмірін енгізіңіз.",phoneLabel:"Телефон нөмірі",demoSms:"Прототипте SMS жіберілмейді. Билет алу үшін растау коды қажет емес.",showTickets:"Билеттерді көрсету",noTickets:"Бұл нөмір бойынша сатып алынған билет жоқ.",returnTicket:"Билетті қайтару (80%)",confirmRefund:"Билетті қайтаруды қалайсыз ба? Демо шарттары бойынша құнының 80%-ы қайтарылады.",ticketRefunded:"Билет қайтарылды. Қайтарылатын сома: {amount}",
    adminTitle:"ТАСЫМАЛДАУШЫ ПАНЕЛІ",manageSailings:"Рейстерді басқару",adminDescription:"Рейстерді қосып, мәртебесін өзгертіп, сатылымдарды қараңыз.",adminLoading:"Жүктелуде…",sailingsAndStatus:"Рейстер мен мәртебесі",route:"Бағыт",departure:"Жөнелу",ship:"Кеме",sales:"Сатылым",status:"Мәртебе",addSailing:"Рейс қосу",originPort:"Жөнелту порты",destinationPort:"Келу порты",shipName:"Кеме атауы",durationHours:"Ұзақтығы (сағ)",startingPrice:"Бастапқы баға (₸)",publishSailing:"Рейсті жариялау",recentBookings:"Соңғы броньдар",ticket:"Билет",phone:"Телефон",amount:"Сома",noBookings:"Әзірше бронь жоқ",statusUpdated:"Рейс мәртебесі жаңартылды",enterDeparture:"Жөнелу уақытын көрсетіңіз",sailingPublished:"Рейс жарияланды",sailingCancelled:"Болдырылмады",selectLanguage:"Тілді таңдау",
    errPhone:"Телефон нөмірін дұрыс енгізіңіз",errRoute:"Рейсті таңдаңыз",errName:"Жолаушының аты-жөнін енгізіңіз",errDocument:"Жеке куәлік немесе төлқұжат нөмірін енгізіңіз",errSeats:"1-ден 4-ке дейін орын таңдаңыз",errDuplicateSeats:"Орындар қайталанбауы керек",errSeatTaken:"Кейбір орындар бос емес. Схеманы жаңартып, басқа орын таңдаңыз",errBooking:"Бронь табылмады немесе уақыты аяқталды",errPaymentMethod:"Төлем әдісін таңдаңыз",errExpired:"Брондау уақыты аяқталды. Орындарды қайта таңдаңыз",errActiveTicket:"Белсенді билет табылмады",errAdminFields:"Порттарды, жөнелу уақытын және кемені толтырыңыз",errAdminValues:"Уақытты, ұзақтықты және бағаны тексеріңіз",errAdminRoute:"Бағыт пен бағаны тексеріңіз",errFuture:"Жөнелу уақыты болашақта болуы керек",errStatus:"Рейс мәртебесі жарамсыз",errSailingNotFound:"Рейс табылмады",errSailingCancelled:"Бұл рейс тоқтатылған және брондауға қолжетімсіз"
  },
  ru: {
    brandTagline:"ПУТЕШЕСТВУЙТЕ ПО-МОРСКОМУ",brandAria:"KemeGo — главная",navSearch:"Найти рейс",navHow:"Как это работает",navCarriers:"Для перевозчиков",myTickets:"Мои билеты",
    heroEyebrow:"МОРЕ БЛИЖЕ, ЧЕМ КАЖЕТСЯ",heroTitle:"Ваше путешествие",heroTitleLine2:"начинается",heroTitleEm:"с моря.",heroDescription:"Выбирайте рейс, находите своё место и отправляйтесь навстречу новым берегам.",heroBenefitEasy:"✦&nbsp; Удобно",heroBenefitSafe:"✦&nbsp; Безопасно",heroBenefitFast:"✦&nbsp; За 3 минуты",heroImageAlt:"Бирюзовое море и скалистый берег",artCaption:"КАСПИЙСКОЕ МОРЕ · КАЗАХСТАН",
    from:"ОТКУДА",to:"КУДА",anyPort:"Любой порт",swapPorts:"Поменять порты местами",departureDate:"ДАТА ОТПРАВЛЕНИЯ",passengers:"ПАССАЖИРЫ",passenger1:"1 пассажир",passenger2:"2 пассажира",passenger3:"3 пассажира",passenger4:"4 пассажира",searchSailing:"Найти рейс",
    yourRoute:"ВАШ МАРШРУТ",popularSailings:"Популярные рейсы",planCaspian:"Планируйте поездку по Каспийскому морю",meals:"Питание",anyClass:"Любой класс",seatClass:"Кресло",comfortClass:"Комфорт",cabinClass:"Каюта",sortTime:"Сначала ранние",sortPrice:"Сначала дешевле",sortDuration:"Сначала быстрее",loadingSailings:"Загружаем рейсы…",
    chooseRoute:"ВЫБИРАЙТЕ СВОЙ МАРШРУТ",feelTheSea:"Почувствуйте дыхание моря",findYourShore:"Найдите свой берег —",letTripBegin:"и позвольте путешествию начаться.",photoWaves:"Морские волны у побережья",fromAktau:"ИЗ АКТАУ",towardSea:"Навстречу морю",routeAktauKuryk:"Актау → Курык&nbsp; ↗",photoBoats:"Небольшие лодки у песчаного берега",newHorizons:"НОВЫЕ ГОРИЗОНТЫ",discoverCoast:"Откройте побережье",routeAktauBautino:"Актау → Баутино&nbsp; ↗",photoCoast:"Скалистый берег и бирюзовое море",timeForYourself:"ВРЕМЯ ДЛЯ СЕБЯ",travelLight:"Путешествуйте легко",routeKurykAktau:"Курык → Актау&nbsp; ↗",
    benefitAllInOne:"Всё в одном месте",benefitAllInOneText:"Расписание, цены и условия без долгих поисков.",benefitChooseSeat:"Ваше место — ваш выбор",benefitChooseSeatText:"Выбирайте удобный класс и место на борту.",benefitTicket:"Билет всегда с вами",benefitTicketText:"Электронный билет можно открыть или распечатать.",plansChange:"Планы могут меняться. Мы рядом.",trackStatus:"Следите за статусом рейса и условиями возврата прямо на сайте.",viewSailings:"Посмотреть рейсы",footerTagline:"Море ближе, чем кажется.",footerCopyright:"© 2026 KemeGo · Демоверсия",
    statusOnTime:"По расписанию",statusDelayed:"Возможна задержка",statusCancelled:"Отменён",availableSeats:"{count} мест",duration:"{hours} ч в пути",mealIncluded:"♨ Питание",noMeal:"· Без питания",fromPrice:"от",perPassenger:"за пассажира",choose:"Выбрать",emptySailings:"На выбранную дату рейсов не найдено. Попробуйте изменить дату или фильтры.",loadError:"Не удалось загрузить рейсы: {error}",sailingCount:"{count} рейсов · цены от {price}",
    seatSelection:"ВЫБОР МЕСТА",selectSeat:"Выберите место",baggage:"Багаж: ручная кладь до 10 кг включена",deck:"Палуба · нос судна ↑",selectUpTo:"Выберите до {count} мест",seatLegend:"Кресло",cabinLegend:"Каюта",takenLegend:"Занято",seatLoading:"Загружаем схему…",passengerName:"ФИО пассажира",passengerNamePlaceholder:"Например, Айдана Сапарова",documentLabel:"ИИН / номер паспорта",documentPlaceholder:"12 цифр или номер паспорта",bookingPhone:"Телефон для билета",emailOptional:"Email (необязательно)",bookingEmailPlaceholder:"you@example.com",selectASeat:"Выберите место",hold15:"Бронь места действует 15 минут",continue:"Продолжить →",maxSeats:"Можно выбрать не более {count} мест",
    finalStep:"ПОСЛЕДНИЙ ШАГ",payTicket:"Оплата билета",payable:"К оплате",reservedUntil:"Место зарезервировано до",card:"▣ Карта",kaspi:"Kaspi",applePay:"Apple Pay",demoPayment:"Демонстрационная оплата: реальные деньги не списываются. Нажмите кнопку, чтобы завершить тестовую покупку.",pay:"Оплатить {amount}",holdExpired:"Время резерва истекло",ticketReady:"БИЛЕТ ГОТОВ",goodTrip:"Хорошего путешествия!",bookingConfirmed:"Бронь подтверждена. Сохраните билет или распечатайте его перед посадкой.",printPdf:"Распечатать / PDF",ticketListButton:"Мои билеты",demoBoarding:"Электронный посадочный талон · Номер билета {id}. Это демонстрационная бронь без настоящего QR-кода.",passengerLabel:"Пассажир",sailingLabel:"Рейс",seatsLabel:"Места",costLabel:"Стоимость",paid:"Оплачен",refundStatus:"Возвращён",heldStatus:"Забронирован",expiredStatus:"Срок истёк",
    accountTitle:"ЛИЧНЫЙ КАБИНЕТ",myTicketsTitle:"Мои билеты",enterBookingPhone:"Введите номер телефона, указанный при бронировании.",phoneLabel:"Номер телефона",demoSms:"Для прототипа SMS не отправляется. Для покупки билета код-подтверждение не требуется.",showTickets:"Показать билеты",noTickets:"Покупок по этому номеру пока нет.",returnTicket:"Оформить возврат (80%)",confirmRefund:"Отменить билет? По демо-правилам возвращается 80% стоимости.",ticketRefunded:"Билет отменён. Возврат: {amount}",
    adminTitle:"ПАНЕЛЬ ПЕРЕВОЗЧИКА",manageSailings:"Управление рейсами",adminDescription:"Создавайте рейсы, обновляйте статусы и смотрите тестовые продажи.",adminLoading:"Загрузка…",sailingsAndStatus:"Рейсы и статус",route:"Маршрут",departure:"Отправление",ship:"Судно",sales:"Продажи",status:"Статус",addSailing:"Добавить рейс",originPort:"Порт отправления",destinationPort:"Порт прибытия",shipName:"Название судна",durationHours:"Длительность (ч)",startingPrice:"Цена от (₸)",publishSailing:"Опубликовать рейс",recentBookings:"Последние бронирования",ticket:"Билет",phone:"Телефон",amount:"Сумма",noBookings:"Бронирований пока нет",statusUpdated:"Статус рейса обновлён",enterDeparture:"Укажите время отправления",sailingPublished:"Рейс опубликован",sailingCancelled:"Отменён",selectLanguage:"Выбрать язык",
    errPhone:"Введите корректный номер телефона",errRoute:"Выберите рейс",errName:"Укажите ФИО пассажира",errDocument:"Укажите номер удостоверения или паспорта",errSeats:"Выберите от 1 до 4 мест",errDuplicateSeats:"Места не должны повторяться",errSeatTaken:"Некоторые места уже заняты. Обновите схему и выберите другие места",errBooking:"Бронь не найдена или срок резерва истёк",errPaymentMethod:"Выберите способ оплаты",errExpired:"Время брони истекло. Выберите места заново",errActiveTicket:"Активный билет не найден",errAdminFields:"Заполните порты, время отправления и судно",errAdminValues:"Проверьте время, длительность и цену",errAdminRoute:"Проверьте маршрут и цену",errFuture:"Время отправления должно быть в будущем",errStatus:"Недопустимый статус рейса",errSailingNotFound:"Рейс не найден",errSailingCancelled:"Этот рейс отменён и недоступен для бронирования"
  },
  en: {
    brandTagline:"TRAVEL BY SEA",brandAria:"KemeGo home",navSearch:"Find a sailing",navHow:"How it works",navCarriers:"For carriers",myTickets:"My tickets",
    heroEyebrow:"THE SEA IS CLOSER THAN YOU THINK",heroTitle:"Your journey",heroTitleLine2:"starts",heroTitleEm:"at sea.",heroDescription:"Choose a sailing, find your seat, and set off toward new shores.",heroBenefitEasy:"✦&nbsp; Easy",heroBenefitSafe:"✦&nbsp; Safe",heroBenefitFast:"✦&nbsp; In 3 minutes",heroImageAlt:"Turquoise sea and rocky coast",artCaption:"CASPIAN SEA · KAZAKHSTAN",
    from:"FROM",to:"TO",anyPort:"Any port",swapPorts:"Swap ports",departureDate:"DEPARTURE DATE",passengers:"PASSENGERS",passenger1:"1 passenger",passenger2:"2 passengers",passenger3:"3 passengers",passenger4:"4 passengers",searchSailing:"Find a sailing",
    yourRoute:"YOUR ROUTE",popularSailings:"Popular sailings",planCaspian:"Plan a trip across the Caspian Sea",meals:"Meals",anyClass:"Any class",seatClass:"Seat",comfortClass:"Comfort",cabinClass:"Cabin",sortTime:"Earliest first",sortPrice:"Lowest price",sortDuration:"Fastest first",loadingSailings:"Loading sailings…",
    chooseRoute:"CHOOSE YOUR ROUTE",feelTheSea:"Feel the sea breeze",findYourShore:"Find your own shore —",letTripBegin:"and let the journey begin.",photoWaves:"Sea waves along the coast",fromAktau:"FROM AKTAU",towardSea:"Head for the sea",routeAktauKuryk:"Aktau → Kuryk&nbsp; ↗",photoBoats:"Small boats by a sandy shore",newHorizons:"NEW HORIZONS",discoverCoast:"Explore the coast",routeAktauBautino:"Aktau → Bautino&nbsp; ↗",photoCoast:"Rocky shore and turquoise sea",timeForYourself:"TIME FOR YOURSELF",travelLight:"Travel with ease",routeKurykAktau:"Kuryk → Aktau&nbsp; ↗",
    benefitAllInOne:"Everything in one place",benefitAllInOneText:"Schedules, prices, and details without the searching.",benefitChooseSeat:"Your seat, your choice",benefitChooseSeatText:"Choose the class and seat that suit you.",benefitTicket:"Your ticket is always with you",benefitTicketText:"Open or print your electronic ticket anytime.",plansChange:"Plans can change. We're here to help.",trackStatus:"Check sailing status and refund terms right here.",viewSailings:"Browse sailings",footerTagline:"The sea is closer than you think.",footerCopyright:"© 2026 KemeGo · Demo",
    statusOnTime:"On schedule",statusDelayed:"Possible delay",statusCancelled:"Cancelled",availableSeats:"{count} seats",duration:"{hours} hr journey",mealIncluded:"♨ Meals",noMeal:"· No meals",fromPrice:"from",perPassenger:"per passenger",choose:"Select",emptySailings:"No sailings found for this date. Try changing the date or filters.",loadError:"Could not load sailings: {error}",sailingCount:"{count} sailings · from {price}",
    seatSelection:"SELECT A SEAT",selectSeat:"Choose a seat",baggage:"Baggage: 10 kg carry-on included",deck:"Deck · bow of ship ↑",selectUpTo:"Select up to {count} seats",seatLegend:"Seat",cabinLegend:"Cabin",takenLegend:"Taken",seatLoading:"Loading seat map…",passengerName:"Passenger full name",passengerNamePlaceholder:"For example, Aydana Saparova",documentLabel:"National ID / passport number",documentPlaceholder:"12 digits or passport number",bookingPhone:"Phone for your ticket",emailOptional:"Email (optional)",bookingEmailPlaceholder:"you@example.com",selectASeat:"Choose a seat",hold15:"Your seat is held for 15 minutes",continue:"Continue →",maxSeats:"You can select up to {count} seats",
    finalStep:"FINAL STEP",payTicket:"Pay for your ticket",payable:"Amount due",reservedUntil:"Seat held until",card:"▣ Card",kaspi:"Kaspi",applePay:"Apple Pay",demoPayment:"Demo payment: no real money is charged. Click below to complete the test purchase.",pay:"Pay {amount}",holdExpired:"Your seat hold has expired",ticketReady:"TICKET READY",goodTrip:"Have a great trip!",bookingConfirmed:"Booking confirmed. Save your ticket or print it before boarding.",printPdf:"Print / PDF",ticketListButton:"My tickets",demoBoarding:"Electronic boarding pass · Ticket {id}. This is a demo booking without a real QR code.",passengerLabel:"Passenger",sailingLabel:"Sailing",seatsLabel:"Seats",costLabel:"Price",paid:"Paid",refundStatus:"Refunded",heldStatus:"Reserved",expiredStatus:"Expired",
    accountTitle:"ACCOUNT",myTicketsTitle:"My tickets",enterBookingPhone:"Enter the phone number used for your booking.",phoneLabel:"Phone number",demoSms:"SMS is not sent in this prototype. No verification code is needed to book.",showTickets:"Show tickets",noTickets:"No purchases found for this number.",returnTicket:"Request refund (80%)",confirmRefund:"Cancel this ticket? The demo refund policy returns 80% of the fare.",ticketRefunded:"Ticket cancelled. Refund: {amount}",
    adminTitle:"CARRIER DASHBOARD",manageSailings:"Manage sailings",adminDescription:"Add sailings, update their status, and view demo sales.",adminLoading:"Loading…",sailingsAndStatus:"Sailings and status",route:"Route",departure:"Departure",ship:"Ship",sales:"Sales",status:"Status",addSailing:"Add a sailing",originPort:"Departure port",destinationPort:"Arrival port",shipName:"Ship name",durationHours:"Duration (hours)",startingPrice:"Starting price (₸)",publishSailing:"Publish sailing",recentBookings:"Recent bookings",ticket:"Ticket",phone:"Phone",amount:"Amount",noBookings:"No bookings yet",statusUpdated:"Sailing status updated",enterDeparture:"Enter a departure time",sailingPublished:"Sailing published",sailingCancelled:"Cancelled",selectLanguage:"Select language",
    errPhone:"Enter a valid phone number",errRoute:"Select a sailing",errName:"Enter the passenger's full name",errDocument:"Enter an ID or passport number",errSeats:"Select between 1 and 4 seats",errDuplicateSeats:"Seats cannot be duplicated",errSeatTaken:"Some seats are no longer available. Refresh the map and choose other seats",errBooking:"Booking not found or the hold has expired",errPaymentMethod:"Choose a payment method",errExpired:"Your hold expired. Please select seats again",errActiveTicket:"Active ticket not found",errAdminFields:"Enter the ports, departure time, and ship",errAdminValues:"Check the time, duration, and price",errAdminRoute:"Check the route and price",errFuture:"Departure time must be in the future",errStatus:"Invalid sailing status",errSailingNotFound:"Sailing not found",errSailingCancelled:"This sailing is cancelled and cannot be booked"
  }
};
let language = ["kk", "ru", "en"].includes(localStorage.getItem("kemego-language")) ? localStorage.getItem("kemego-language") : "kk";
const t = (key, values = {}) => {
  let text = translations[language][key] || translations.kk[key] || key;
  for (const [name, value] of Object.entries(values)) text = text.replaceAll(`{${name}}`, value);
  return text;
};
const locale = () => ({ kk:"kk-KZ", ru:"ru-KZ", en:"en-GB" })[language];
const money = value => new Intl.NumberFormat(language === "en" ? "en-GB" : "ru-KZ", { maximumFractionDigits:0 }).format(value) + " ₸";
const dateTime = value => {
  const date = new Date(value);
  if (language === "kk") {
    const months = ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"];
    return `${date.getDate()} ${months[date.getMonth()]}, ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }
  return new Intl.DateTimeFormat(locale(), { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" }).format(date);
};
const shortDate = value => {
  const date = new Date(value);
  if (language === "kk") {
    const weekdays = ["жек", "дүй", "сей", "сәр", "бей", "жұм", "сен"];
    const months = ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"];
    return `${weekdays[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
  }
  return new Intl.DateTimeFormat(locale(), { weekday:"short", day:"numeric", month:"short" }).format(date);
};
const portName = value => {
  const names = { Aktau:{kk:"Ақтау",ru:"Актау",en:"Aktau"}, Kuryk:{kk:"Құрық",ru:"Курык",en:"Kuryk"}, Bautino:{kk:"Баутино",ru:"Баутино",en:"Bautino"} };
  return names[value]?.[language] || value;
};
const className = value => ({ "Кресло":t("seatClass"), "Комфорт":t("comfortClass"), "Каюта":t("cabinClass") })[value] || value;
const statusName = value => ({ on_time:t("statusOnTime"), delayed:t("statusDelayed"), cancelled:t("statusCancelled"), paid:t("paid"), refunded:t("refundStatus"), held:t("heldStatus"), expired:t("expiredStatus") })[value] || value;
function applyLanguage() {
  document.documentElement.lang = language;
  document.title = `KemeGo — ${{kk:"теңізге саяхат",ru:"билеты на морские рейсы",en:"sea travel tickets"}[language]}`;
  $("#language-select").value = language;
  $$("[data-i18n]").forEach(element => { element.innerHTML = t(element.dataset.i18n); });
  $$("[data-i18n-attr]").forEach(element => {
    element.dataset.i18nAttr.split(";").forEach(pair => {
      const [attribute, key] = pair.split(":");
      element.setAttribute(attribute, t(key));
    });
  });
  const anyPortOption = `<option value="">${escapeHtml(t("anyPort"))}</option>`;
  ["#origin", "#destination"].forEach(selector => {
    const select = $(selector), chosen = select.value;
    const ports = state.ports;
    if (ports.length) select.innerHTML = anyPortOption + ports.map(port => `<option value="${escapeHtml(port)}">${escapeHtml(portName(port))}</option>`).join("");
    else select.querySelector("option").textContent = t("anyPort");
    select.value = chosen;
  });
  if (state.sailings.length) renderSailings(state.sailings);
  if ($("#results-caption")) $("#results-caption").textContent = state.sailings.length
    ? t("sailingCount", { count: state.sailings.length, price: money(Math.min(...state.sailings.map(item => item.price))) })
    : t("planCaspian");
}

async function api(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
  const data = await response.json();
  if (!response.ok) throw new Error(translateError(data.error || "Не удалось выполнить запрос"));
  return data;
}
function translateError(message) {
  const errors = {
    "Введите корректный номер телефона":"errPhone",
    "Выберите рейс":"errRoute",
    "Укажите ФИО пассажира":"errName",
    "Укажите номер удостоверения или паспорта":"errDocument",
    "Выберите от 1 до 4 мест":"errSeats",
    "Места не должны повторяться":"errDuplicateSeats",
    "Некоторые места уже заняты. Обновите схему и выберите другие места":"errSeatTaken",
    "Бронь не найдена или срок резерва истёк":"errBooking",
    "Выберите способ оплаты":"errPaymentMethod",
    "Время брони истекло. Выберите места заново":"errExpired",
    "Активный билет не найден":"errActiveTicket",
    "Заполните порты, время отправления и судно":"errAdminFields",
    "Проверьте время, длительность и цену":"errAdminValues",
    "Проверьте маршрут и цену":"errAdminRoute",
    "Время отправления должно быть в будущем":"errFuture",
    "Некорректный JSON":"errAdminValues",
    "Рейс не найден":"errSailingNotFound",
    "Этот рейс отменён и недоступен для бронирования":"errSailingCancelled",
    "Недопустимый статус рейса":"errInvalidStatus"
  };
  return errors[message] ? t(errors[message]) : message;
}
function notify(message, error = false) {
  const toast = $("#toast"); toast.textContent = message; toast.className = "toast show" + (error ? " error" : "");
  clearTimeout(notify.timer); notify.timer = setTimeout(() => { toast.className = "toast"; }, 3300);
}
function modal(content, wide = false) {
  $("#modal-root").innerHTML = `<div class="modal-backdrop"><section class="modal${wide ? " wide" : ""}" role="dialog" aria-modal="true">${content}<button class="modal-close" aria-label="Закрыть">×</button></section></div>`;
  $(".modal-close").onclick = closeModal;
  $(".modal-backdrop").addEventListener("click", event => { if (event.target.classList.contains("modal-backdrop")) closeModal(); });
  document.onkeydown = event => { if (event.key === "Escape") closeModal(); };
}
function closeModal() { $("#modal-root").innerHTML = ""; document.onkeydown = null; }
function localDate(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date - offset).toISOString().slice(0, 10);
}
function fillPorts(ports) {
  ["#origin", "#destination"].forEach(selector => {
    const select = $(selector), chosen = select.value;
    select.innerHTML = `<option value="">${escapeHtml(t("anyPort"))}</option>` + ports.map(port => `<option value="${escapeHtml(port)}">${escapeHtml(portName(port))}</option>`).join("");
    select.value = chosen;
  });
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function statusPill(status) {
  return `<span class="status-pill ${status === "on_time" ? "" : status}">${statusName(status)}</span>`;
}
function renderSailings(sailings) {
  const list = $("#sailing-list");
  if (!sailings.length) {
    list.innerHTML = `<div class="empty-state">${escapeHtml(t("emptySailings"))}</div>`;
    return;
  }
  list.innerHTML = sailings.map(item => `<article class="sailing-card">
    <div class="sailing-top"><span class="ship-name">⚓ ${escapeHtml(item.ship)} · ${escapeHtml(t("availableSeats", { count:item.available }))}</span>${statusPill(item.status)}</div>
    <div class="route-row"><div class="route-point"><strong>${escapeHtml(portName(item.origin))}</strong><small>${dateTime(item.depart_at)}</small></div>
      <div class="route-line"><span class="route-duration">${escapeHtml(t("duration", { hours:item.duration_hours }))}</span></div>
      <div class="route-point"><strong>${escapeHtml(portName(item.destination))}</strong><small>${dateTime(item.arrive_at)}</small></div></div>
    <div class="sailing-bottom"><div class="amenities"><span>◷ ${shortDate(item.depart_at)}</span><span>${item.meals ? t("mealIncluded") : t("noMeal")}</span><span>${item.wifi ? "⌁ Wi-Fi" : ""}</span></div>
    <div class="sailing-action"><div class="price-area"><strong>${t("fromPrice")} ${money(item.price)}</strong><small>${t("perPassenger")}</small></div><button class="primary-button choose-button" data-sailing="${item.id}" ${item.status === "cancelled" ? "disabled" : ""}>${item.status === "cancelled" ? t("sailingCancelled") : t("choose")}</button></div></div>
  </article>`).join("");
  $$(".choose-button", list).forEach(button => button.onclick = () => openSailing(button.dataset.sailing));
}
async function loadSailings() {
  const params = new URLSearchParams();
  ["origin", "destination", "date"].forEach(key => { const val = $(`#${key === "date" ? "travel-date" : key}`).value; if (val) params.set(key, val); });
  if ($("#filter-class").value) params.set("class", $("#filter-class").value);
  if ($("#filter-meals").checked) params.set("meals", "true");
  if ($("#filter-wifi").checked) params.set("wifi", "true");
  params.set("sort", $("#sort-by").value);
  $("#sailing-list").innerHTML = `<div class="loading-card">${escapeHtml(t("loadingSailings"))}</div>`;
  try {
    const data = await api(`/api/sailings?${params}`);
    state.sailings = data.sailings; state.ports = data.ports; fillPorts(data.ports); renderSailings(state.sailings);
    $("#results-caption").textContent = t("sailingCount", { count:state.sailings.length, price:state.sailings.length ? money(Math.min(...state.sailings.map(x => x.price))) : "—" });
  } catch (error) { notify(error.message, true); $("#sailing-list").innerHTML = `<div class="empty-state">${escapeHtml(t("loadError", { error:error.message }))}</div>`; }
}
async function openSailing(id) {
  const sailing = state.sailings.find(item => String(item.id) === String(id));
  if (!sailing) return;
  state.selectedSailing = sailing; state.selectedSeats = [];
  modal(`<div class="eyebrow muted-eyebrow">${t("seatSelection")}</div><h2>${escapeHtml(portName(sailing.origin))} — ${escapeHtml(portName(sailing.destination))}</h2>
    <p class="modal-subtitle">${escapeHtml(sailing.ship)} · ${dateTime(sailing.depart_at)} · ${escapeHtml(t("duration", { hours:sailing.duration_hours }))}<br>${statusPill(sailing.status)} &nbsp; ${t("baggage")}</p>
    <div class="seat-layout"><div class="deck-label"><span>${t("deck")}</span><span>${t("selectUpTo", { count:$("#passengers").value })}</span></div>
      <div class="seat-legend"><span><i class="legend-dot" style="background:white;border:1px solid #cddbd4"></i>${t("seatLegend")}</span><span><i class="legend-dot" style="background:#fff;border:1px solid #eac8af"></i>${t("cabinLegend")}</span><span><i class="legend-dot" style="background:#e6e9e7"></i>${t("takenLegend")}</span></div>
      <div id="seat-grid" class="seat-grid"><span>${t("seatLoading")}</span></div></div>
    <div class="booking-fields"><div class="form-field"><label for="passenger-name">${t("passengerName")}</label><input id="passenger-name" autocomplete="name" placeholder="${t("passengerNamePlaceholder")}"></div>
    <div class="form-field"><label for="passenger-document">${t("documentLabel")}</label><input id="passenger-document" placeholder="${t("documentPlaceholder")}"></div>
    <div class="form-field"><label for="booking-phone">${t("bookingPhone")}</label><input id="booking-phone" type="tel" placeholder="+7 700 000 00 00"></div>
    <div class="form-field"><label for="booking-email">${t("emailOptional")}</label><input id="booking-email" type="email" placeholder="${t("bookingEmailPlaceholder")}"></div></div>
    <div class="booking-summary"><div><strong id="booking-total">${t("selectASeat")}</strong><small>${t("hold15")}</small></div><button id="continue-booking" class="primary-button">${t("continue")}</button></div>`);
  try {
    const data = await api(`/api/sailings/${id}/seats`);
    $("#seat-grid").innerHTML = data.seats.map(seat => `<button class="seat${seat.class === "Каюта" ? " cabin" : ""}${seat.taken ? " taken" : ""}" data-label="${escapeHtml(seat.label)}" data-price="${seat.price}" ${seat.taken ? "disabled" : ""} title="${escapeHtml(className(seat.class))} · ${money(seat.price)}">${escapeHtml(seat.label)}</button>`).join("");
    $$(".seat:not(.taken)").forEach(button => button.onclick = () => toggleSeat(button));
    $("#continue-booking").onclick = createBooking;
  } catch (error) { notify(error.message, true); closeModal(); }
}
function toggleSeat(button) {
  const label = button.dataset.label, max = Number($("#passengers").value);
  if (state.selectedSeats.includes(label)) { state.selectedSeats = state.selectedSeats.filter(item => item !== label); button.classList.remove("selected"); }
  else if (state.selectedSeats.length >= max) { notify(t("maxSeats", { count:max })); return; }
  else { state.selectedSeats.push(label); button.classList.add("selected"); }
  const total = state.selectedSeats.reduce((sum, item) => sum + Number($(`[data-label="${item}"]`).dataset.price), 0);
  $("#booking-total").textContent = state.selectedSeats.length ? money(total) : t("selectASeat");
}
async function createBooking() {
  const data = { sailing_id: state.selectedSailing.id, seats: state.selectedSeats, name: $("#passenger-name").value, document: $("#passenger-document").value, phone: $("#booking-phone").value };
  try {
    state.booking = await api("/api/bookings", { method: "POST", body: JSON.stringify(data) });
    state.booking.phone = data.phone; state.booking.name = data.name; state.booking.document = data.document;
    showPayment();
  } catch (error) { notify(error.message, true); }
}
function showPayment() {
  modal(`<div class="eyebrow muted-eyebrow">${t("finalStep")}</div><h2>${t("payTicket")}</h2><p class="modal-subtitle">${escapeHtml(portName(state.selectedSailing.origin))} — ${escapeHtml(portName(state.selectedSailing.destination))} · ${t("seatsLabel").toLowerCase()} ${state.selectedSeats.join(", ")}</p>
    <div class="booking-summary"><div><span>${t("payable")}</span><strong>${money(state.booking.total)}</strong></div><div><small>${t("reservedUntil")}</small><small id="hold-timer"></small></div></div>
    <div class="payment-choices"><button class="payment-choice selected" data-method="card">${t("card")}</button><button class="payment-choice" data-method="kaspi">${t("kaspi")}</button><button class="payment-choice" data-method="applepay">${t("applePay")}</button></div>
    <div class="demo-note">${t("demoPayment")}</div>
    <button id="pay-now" class="primary-button" style="width:100%;padding:14px">${t("pay", { amount:money(state.booking.total) })}</button>`);
  $$(".payment-choice").forEach(button => button.onclick = () => { $$(".payment-choice").forEach(el => el.classList.remove("selected")); button.classList.add("selected"); state.paymentMethod = button.dataset.method; });
  const expires = new Date(state.booking.expires_at);
  const tick = () => {
    if (!$("#hold-timer")) return clearInterval(timer);
    const seconds = Math.max(0, Math.floor((expires - Date.now()) / 1000));
    $("#hold-timer").textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    if (!seconds) { clearInterval(timer); notify(t("holdExpired"), true); }
  };
  tick(); const timer = setInterval(tick, 1000);
  $("#pay-now").onclick = completePayment;
}
async function completePayment() {
  try {
    await api("/api/pay", { method: "POST", body: JSON.stringify({ booking_id: state.booking.booking_id, method: state.paymentMethod }) });
    modal(`<div class="eyebrow muted-eyebrow">${t("ticketReady")}</div><h2>${t("goodTrip")}</h2><p class="modal-subtitle">${t("bookingConfirmed")}</p>${ticketMarkup({ ...state.booking, status: "paid", phone: state.booking.phone, passenger_name: state.booking.name, seats: JSON.stringify(state.selectedSeats), total: state.booking.total, document: state.booking.document, sailing: state.selectedSailing }, true)}`);
    $("#print-ticket").onclick = () => window.print();
    $("#ticket-account").onclick = () => showAccount(state.booking.phone);
    loadSailings();
  } catch (error) { notify(error.message, true); }
}
function ticketMarkup(ticket, fresh = false) {
  const sailing = ticket.sailing || ticket;
  const seats = Array.isArray(ticket.seats) ? ticket.seats : JSON.parse(ticket.seats || "[]");
  const ticketId = ticket.id || ticket.booking_id;
  return `<div class="ticket-card"><div class="ticket-code">KEMEGO · ${escapeHtml(ticketId)}</div><div class="ticket-route">${escapeHtml(portName(sailing.origin))} <span style="color:#91aaa2">→</span> ${escapeHtml(portName(sailing.destination))}</div>
    <div class="ticket-meta">${t("passengerLabel")}: ${escapeHtml(ticket.passenger_name || ticket.name || "")}<br>${t("sailingLabel")}: ${dateTime(sailing.depart_at)} · ${escapeHtml(sailing.ship)}<br>${t("seatsLabel")}: ${escapeHtml(seats.join(", "))}<br>${t("costLabel")}: ${money(ticket.total)} · ${escapeHtml(statusName(ticket.status))}</div>
    <div class="demo-note">${t("demoBoarding", { id:escapeHtml(ticketId) })}</div>
    <div class="ticket-actions"><button class="primary-button" id="print-ticket">${t("printPdf")}</button>${fresh ? `<button class="secondary-button" id="ticket-account">${t("ticketListButton")}</button>` : ""}</div></div>`;
}
function showAccount(phone = "") {
  modal(`<div class="eyebrow muted-eyebrow">${t("accountTitle")}</div><h2>${t("myTicketsTitle")}</h2><p class="modal-subtitle">${t("enterBookingPhone")}</p><div class="form-field"><label for="account-phone">${t("phoneLabel")}</label><input id="account-phone" type="tel" value="${escapeHtml(phone)}" placeholder="+7 700 000 00 00"></div>
    <div class="demo-note">${t("demoSms")}</div><button id="load-tickets" class="primary-button" style="margin-top:12px">${t("showTickets")}</button><div id="ticket-list"></div>`);
  $("#load-tickets").onclick = async () => {
    try {
      const data = await api(`/api/tickets?phone=${encodeURIComponent($("#account-phone").value)}`);
      $("#ticket-list").innerHTML = data.tickets.length ? data.tickets.map(ticket => `<div class="ticket-row"><div><strong>${escapeHtml(portName(ticket.origin))} → ${escapeHtml(portName(ticket.destination))}</strong><small>${dateTime(ticket.depart_at)} · ${escapeHtml(statusName(ticket.status))} · ${money(ticket.total)}</small><small>${t("ticket")} ${escapeHtml(ticket.id)} · ${t("seatsLabel")}: ${escapeHtml(JSON.parse(ticket.seats).join(", "))}</small>${ticket.status === "paid" ? `<button class="secondary-button return-ticket" data-id="${ticket.id}" style="margin-top:9px">${t("returnTicket")}</button>` : ticket.status === "refunded" ? `<small>${t("refundStatus")}: ${money(ticket.refund_amount)}</small>` : ""}</div><span>${escapeHtml(ticket.ship)}</span></div>`).join("") : `<div class="empty-state">${t("noTickets")}</div>`;
      $$(".return-ticket").forEach(button => button.onclick = () => refundTicket(button.dataset.id, $("#account-phone").value));
    } catch (error) { notify(error.message, true); }
  };
}
async function refundTicket(id, phone) {
  if (!confirm(t("confirmRefund"))) return;
  try { const result = await api(`/api/tickets/${id}/refund`, { method: "POST", body: "{}" }); notify(t("ticketRefunded", { amount:money(result.refund_amount) })); showAccount(phone); setTimeout(() => $("#load-tickets")?.click(), 0); }
  catch (error) { notify(error.message, true); }
}
function showAdmin() {
  modal(`<div class="eyebrow muted-eyebrow">${t("adminTitle")}</div><h2>${t("manageSailings")}</h2><p class="modal-subtitle">${t("adminDescription")}</p><div id="admin-content">${t("adminLoading")}</div>`, true);
  loadAdmin();
}
async function loadAdmin() {
  try {
    const data = await api("/api/admin");
    $("#admin-content").innerHTML = `<h3>${t("sailingsAndStatus")}</h3><div style="overflow:auto"><table class="admin-table"><thead><tr><th>${t("route")}</th><th>${t("departure")}</th><th>${t("ship")}</th><th>${t("sales")}</th><th>${t("status")}</th></tr></thead><tbody>${data.sailings.slice(0, 15).map(item => `<tr><td>${escapeHtml(portName(item.origin))} → ${escapeHtml(portName(item.destination))}</td><td>${dateTime(item.depart_at)}</td><td>${escapeHtml(item.ship)}</td><td>${item.sales}</td><td><select class="status-select" data-id="${item.id}"><option value="on_time" ${item.status === "on_time" ? "selected" : ""}>${t("statusOnTime")}</option><option value="delayed" ${item.status === "delayed" ? "selected" : ""}>${t("statusDelayed")}</option><option value="cancelled" ${item.status === "cancelled" ? "selected" : ""}>${t("statusCancelled")}</option></select></td></tr>`).join("")}</tbody></table></div>
      <h3>${t("addSailing")}</h3><div class="admin-form"><div class="form-field"><label>${t("originPort")}</label><input id="admin-origin" placeholder="${portName("Aktau")}"></div><div class="form-field"><label>${t("destinationPort")}</label><input id="admin-destination" placeholder="${portName("Kuryk")}"></div><div class="form-field"><label>${t("shipName")}</label><input id="admin-ship" placeholder="${t("shipName")}"></div><div class="form-field"><label>${t("departure")}</label><input id="admin-depart" type="datetime-local"></div><div class="form-field"><label>${t("durationHours")}</label><input id="admin-duration" type="number" min="1" value="3"></div><div class="form-field"><label>${t("startingPrice")}</label><input id="admin-price" type="number" min="1" value="12500"></div><label class="filter-chip"><input id="admin-meals" type="checkbox"> ${t("meals")}</label><label class="filter-chip"><input id="admin-wifi" type="checkbox"> Wi-Fi</label></div><button id="create-sailing" class="primary-button" style="margin-top:12px">${t("publishSailing")}</button>
      <h3 style="margin-top:24px">${t("recentBookings")}</h3><div style="overflow:auto"><table class="admin-table"><thead><tr><th>${t("ticket")}</th><th>${t("route")}</th><th>${t("phone")}</th><th>${t("amount")}</th><th>${t("status")}</th></tr></thead><tbody>${data.bookings.slice(0, 10).map(item => `<tr><td>${escapeHtml(item.id)}</td><td>${escapeHtml(portName(item.origin))} → ${escapeHtml(portName(item.destination))}</td><td>${escapeHtml(item.phone)}</td><td>${money(item.total)}</td><td>${escapeHtml(statusName(item.status))}</td></tr>`).join("") || `<tr><td colspan='5'>${t("noBookings")}</td></tr>`}</tbody></table></div>`;
    $$(".status-select").forEach(select => select.onchange = async () => {
      try { await api(`/api/sailings/${select.dataset.id}/status`, { method: "POST", body: JSON.stringify({ status:select.value }) }); notify(t("statusUpdated")); loadAdmin(); loadSailings(); }
      catch (error) { notify(error.message, true); }
    });
    $("#create-sailing").onclick = async () => {
      const departure = $("#admin-depart").value;
      if (!departure) { notify(t("enterDeparture"), true); return; }
      const payload = { origin: $("#admin-origin").value, destination: $("#admin-destination").value, ship: $("#admin-ship").value, depart_at: new Date(departure).toISOString(), duration_hours: $("#admin-duration").value, price: $("#admin-price").value, meals: $("#admin-meals").checked, wifi: $("#admin-wifi").checked };
      try { await api("/api/sailings", { method: "POST", body: JSON.stringify(payload) }); notify(t("sailingPublished")); loadAdmin(); loadSailings(); }
      catch (error) { notify(error.message, true); }
    };
  } catch (error) { $("#admin-content").textContent = error.message; }
}

$("#search-button").onclick = () => { loadSailings(); $("#results").scrollIntoView({ behavior: "smooth" }); };
$("#swap-ports").onclick = () => { const origin = $("#origin").value; $("#origin").value = $("#destination").value; $("#destination").value = origin; };
["filter-meals", "filter-wifi", "filter-class", "sort-by"].forEach(id => $(`#${id}`).addEventListener("change", loadSailings));
$("#language-select").onchange = event => {
  language = event.target.value;
  localStorage.setItem("kemego-language", language);
  applyLanguage();
};
$("#account-open").onclick = () => showAccount();
$("#admin-open").onclick = showAdmin;
$$(".inspiration-card").forEach(card => card.onclick = () => {
  $("#origin").value = card.dataset.origin;
  $("#destination").value = card.dataset.destination;
  loadSailings().then(() => $("#results").scrollIntoView({ behavior: "smooth" }));
});
$("#travel-date").min = localDate(new Date());
$("#travel-date").value = localDate(new Date(Date.now() + 86400000));
applyLanguage();
loadSailings();
