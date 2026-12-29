const CITY = {
 jesolo:{ru:"Лидо ди Йезоло",en:"Lido di Jesolo",it:"Lido di Jesolo",km:{ru:"45 км от Венеции · море",en:"45 km from Venice · sea",it:"45 km da Venezia · mare"}},
 venezia:{ru:"Венеция",en:"Venice",it:"Venezia",km:{ru:"исторический центр",en:"historic centre",it:"centro storico"}},
 treviso:{ru:"Тревизо",en:"Treviso",it:"Treviso",km:{ru:"30 км от Венеции",en:"30 km from Venice",it:"30 km da Venezia"}},
 padova:{ru:"Падуя",en:"Padua",it:"Padova",km:{ru:"40 км от Венеции",en:"40 km from Venice",it:"40 km da Venezia"}},
 abano:{ru:"Абано Термы",en:"Abano Terme",it:"Abano Terme",km:{ru:"термы · 12 км от Падуи",en:"spa towns · 12 km from Padua",it:"terme · 12 km da Padova"}}
};
const TYPE = {apt:{ru:"Квартира",en:"Apartment",it:"Appartamento"},pent:{ru:"Пентхаус",en:"Penthouse",it:"Attico"},villa:{ru:"Вилла / дом",en:"Villa / house",it:"Villa / casa"},estate:{ru:"Поместье",en:"Estate",it:"Tenuta"}};
const TAG = {sea:{ru:"вид на море",en:"sea view",it:"vista mare"},pool:{ru:"бассейн",en:"pool",it:"piscina"},terrace:{ru:"терраса",en:"terrace",it:"terrazzo"},garden:{ru:"сад",en:"garden",it:"giardino"},garage:{ru:"гараж / парковка",en:"garage / parking",it:"garage / posto auto"},new:{ru:"новостройка",en:"new build",it:"nuova costruzione"},historic:{ru:"исторический центр",en:"historic centre",it:"centro storico"}};
const BUDGET = [{k:"b1",max:400000,ru:"до €400 тыс.",en:"up to €400k",it:"fino a €400 mila"},{k:"b2",min:400000,max:700000,ru:"€400–700 тыс.",en:"€400–700k",it:"€400–700 mila"},{k:"b3",min:700000,max:1500000,ru:"€700 тыс. – 1,5 млн",en:"€700k – 1.5m",it:"€700 mila – 1,5 mln"},{k:"b4",min:1500000,ru:"от €1,5 млн",en:"€1.5m+",it:"oltre €1,5 mln"},{k:"b0",ru:"Пока не знаю",en:"Not sure yet",it:"Non lo so ancora"}];

const T = {
ru:{tagline:"Your Property. Your Italy.",nav1:"Недвижимость",nav2:"Инвестиции",nav3:"Лидо ди Йезоло",nav4:"Concierge",nav5:"О проекте",nav6:"Контакты",
heroEyebrow:"Персональный подбор недвижимости • Италия",heroH1a:"Your Property.",heroH1b:"Your Italy.",heroLead:"Подбираем квартиры, виллы и поместья в регионе Венето и Италии: апартаменты у моря в Лидо ди Йезоло, в Венеции, Тревизо, Падуе, на термальных источниках. Изучаем весь рынок и представляем исключительно ваши интересы.",
ctaQuiz:"Получить подборку",ctaJesolo:"10 объектов в Йезоло",fact1:"лет в Италии",fact3:"консультация-знакомство",photoCredit:"фото: агентство-партнёр",
dirEyebrow:"Актуальные подборки",dirH:"5 городов в регионе Венето",dirP:"От пляжей Адриатики до вилл на холмах Просекко. Нажмите на направление, чтобы начать подборку.",
selEyebrow:"Быстрая подборка",selH:"Объекты под ваш запрос",selP:"Только актуальные объявления, без аукционов. Каталог обновляется каждую неделю; наличие и цену подтверждаем перед показом.",
magEyebrow:"Каталог · Лидо ди Йезоло",magH:"10 объектов у моря, актуальных на сегодня",magP:"Оставьте контакты и сразу откройте каталог. PDF-версию Наталья пришлёт на вашу почту.",magL1:"Квартиры от 2 до 3 спален, от первой линии до центра Лидо",magL2:"Фото, площадь, спальни, цена и особенности каждого объекта",magL3:"Бесплатная 30-минутная консультация по региону Венето",
fName:"Имя",fPhone:"Телефон с кодом страны",consent:"Согласен(на) на обработку персональных данных в соответствии с GDPR (Reg. UE 2016/679) и D.Lgs. 196/2003.",magBtn:"Открыть каталог",magPdf:"Получить PDF в WhatsApp",
invEyebrow:"Инвестиционная недвижимость",invH:"Виллы, поместья, пентхаусы",invP:"Элитные объекты от €700 тыс.: палаццо в Венеции и Тревизо, венецианские виллы, пентхаусы Абано и квартиры на первой линии Йезоло.",
howEyebrow:"Как мы работаем",howH:"От брифа до ключей",s1b:"Бриф и подборка",s1s:"Вы отвечаете на 6 вопросов, мы готовим персональную подборку.",s2b:"Видеопоказы",s2s:"Онлайн-показ любого объекта, также мы организуем просмотры на месте.",s3b:"Проверка и переговоры",s3s:"Документы, кадастр, долги и обременения проверяем до начала сделки.",s4b:"Нотариус",s4s:"Сопровождаем сделку от выбора объекта до подписания акта купли-продажи у нотариуса с переводчиком и остаёмся на связи после покупки.",
whyEyebrow:"Почему мы, а не агентство",whyH:"На стороне покупателя",w1b:"Не привязаны к агентству",w1s:"Агентство продаёт свои объекты. Мы ищем по всему рынку и представляем только ваши интересы.",w2b:"Показываем объект со всех сторон",w2s:"Реальная стоимость, налоги, нотариус, комиссии и НДС — до того, как вы внесёте задаток.",w3b:"Один консультант на вашем языке",w3s:"Без посредников, ваш ассистент общается с итальянцами напрямую.",w4b:"Проверенные партнёры",w4s:"Юрист, нотариус, застройщики и управляющие компании, с которыми работаем годами.",
pkEyebrow:"Услуги и стоимость",pkH:"Выберите формат",pkP:"Начните с бесплатной консультации: разберём бюджет, регион и шаги покупки.",p1e:"Первый шаг",p1h:"Консультация 30 минут",p1c:"Бесплатно",p1l1:"Регионы и уровень цен",p1l2:"Расходы на покупку и содержание",p1l3:"План действий",book:"Записаться",
p2e:"Под ключ",p2h:"Полный подбор и сопровождение",p2c:"от €3 200 до €5 500",p2l1:"Анализ рынка и подбор по всем требованиям",p2l2:"Просмотры с консультантом",p2l3:"Проверка долгов и обременений",p2l4:"Сопровождение до нотариального акта купли-продажи",order:"Заказать",
p3e:"Право и налоги",p3h:"Консультация 1,5 часа",p3c:"По запросу",p3l1:"Процесс покупки в Италии",p3l2:"Налоги и содержание недвижимости",p3l3:"ВНЖ и релокация",ask:"Запросить",pkNote:"Стоимость полного пакета зависит от объекта недвижимости.",
cH:"До покупки, во время и после",cP:"Один контакт для всего, что связано с вашим домом и жизнью в Италии.",c1:"До покупки",c1a:"Бриф и подборка",c1b:"Онлайн-показы",c1c:"Поездка на просмотры, отель, трансфер",c1d:"Codice fiscale и счёт в банке",c2:"Сделка",c2a:"Переговоры о цене",c2b:"Проверка кадастра и документов",c2c:"Юристы",c2d:"Переводчик у нотариуса",c3:"После покупки",c3a:"Охрана дома",c3b:"Интерьер под ключ",c3c:"Сезонная аренда",c3d:"Клининг",c3e:"Управление недвижимостью",c4:"Жизнь в Италии",c4a:"Лучшие города и курорты",c4b:"Англоязычные школы",c4c:"Университеты",c4d:"Комьюнити и путешествия",
aEyebrow:"Ваш консультант",aH:"Наталья Приходько",aP1:"Живу в Италии более 20 лет, работаю в Лидо ди Йезоло по всему региону Венето: Йезоло, Венеция, Падуя, Тревизо, Абано-Терме и других городах Италии.",aP2:"Каждый день слежу за местным рынком и отбираю лучшие предложения по цене, состоянию и расположению. С 2009 года веду проект ItaliaGid об отдыхе в Италии.",st1:"лет в Италии",st2:"год основания ItaliaGid",st3:"языка общения",rEyebrow:"Отзывы клиентов",
jH:"Журнал покупателя",jP:"Коротко о том, как устроена покупка недвижимости в Италии и на что смотреть до задатка.",
kEyebrow:"Контакты",kH:"Напишите нам",kP:"Ответим в WhatsApp или Telegram в течение рабочего дня. Удобное время для звонка: 11:00 по Москве (09:00 по Италии).",kAddr:"Адрес",kWa:"Написать в WhatsApp",kTg:"Открыть Telegram",footNote:"Фото объектов: агентства-партнёры. Цены и наличие подтверждаются перед показом.",
back:"Назад",next:"Далее",show:"Показать подборку",step:"Шаг",of:"из",
q1:"Где ищете недвижимость?",q2:"Какой тип объекта?",q3:"Ваш бюджет",q4:"Спальни и площадь",q5:"Что важно?",q6:"Куда прислать подборку?",
any:"Любое направление",anyType:"Любой тип",bedsMin:"Спален не меньше",m2min:"Площадь от, м²",optional:"можно пропустить",multi:"можно выбрать несколько вариантов",
msgr:"Мессенджер",call:"Удобно созвониться",callToday:"Сегодня в 11:00 МСК (09:00 Италия)",callTomorrow:"Завтра в 11:00 МСК (09:00 Италия)",callLater:"Позже, напишите мне",
errPick:"Выберите вариант, чтобы продолжить.",errContact:"Укажите телефон или e-mail.",errConsent:"Нужно согласие на обработку персональных данных.",
privacyT:"Как мы используем данные",privacy:["Данные (имя, телефон, e-mail, параметры запроса) нужны только для подбора недвижимости и связи с вами.","Владелец данных: Natalia Prykhodko, P.IVA 04281740276, Lido di Jesolo (VE). Контакт: italiagid@gmail.com.","Основание: ваше согласие (Reg. UE 2016/679, D.Lgs. 196/2003). Данные не передаются третьим лицам без вашего согласия; вы можете запросить их удаление в любой момент."],
exTitle:"Пример",exBrief:"Лидо ди Йезоло · бюджет до €700 тыс. · от 2 спален. Ответьте на 6 вопросов, чтобы увидеть объекты под ваш запрос.",
found:(n)=>`Нашлось объектов: ${n}`,few:(n)=>`По вашему запросу нашлось ${n} из 5–7 объектов. Остальные подберём индивидуально: часть предложений не публикуется на порталах.`,none:"Сейчас в каталоге нет объектов под все ваши условия. Подберём индивидуально или предложим расширить критерии.",
sendWa:"Отправить заявку в WhatsApp",sendMail:"Отправить на e-mail",copy:"Скопировать подборку",copied:"Подборка скопирована",indiv:"Индивидуальный подбор",edit:"Изменить запрос",
beds:"сп.",baths:"ванн.",from:"от",vat:"+ НДС",asof:`Актуально на ${ASOF} · наличие подтверждается`,ask2:"Спросить в WhatsApp",match:"Совпадения",
waObj:(o,lang)=>`Здравствуйте, Наталья! Меня интересует объект ${o.r}: ${CITY[o.c].ru}, ${o.z}, ${o.b?o.b+" сп., ":""}${o.m} м², ${fmt(o.p,"ru")}. Хочу узнать подробности и записаться на видеопоказ.`,
waPack:{pack1:"Здравствуйте, Наталья! Хочу записаться на бесплатную 30-минутную консультацию по покупке недвижимости в Италии.",pack2:"Здравствуйте, Наталья! Интересует полный пакет подбора и сопровождения. Расскажите, пожалуйста, подробнее.",pack3:"Здравствуйте, Наталья! Хочу записаться на консультацию 1,5 часа по покупке недвижимости в Италии.",contact:"Здравствуйте, Наталья! Пишу с сайта Italy Property Concierge."},
magDone:(n)=>`Каталог «Лидо ди Йезоло»: ${n} объектов, актуально на ${ASOF}.`,magWaText:(nm,em)=>`Здравствуйте, Наталья! Я ${nm||"—"}. Пришлите, пожалуйста, PDF «10 объектов в Лидо ди Йезоло» на ${em||"мой e-mail"}.`,
reqT:"Заявка на подборку",reqName:"Имя",reqPhone:"Телефон",reqMsgr:"Мессенджер",reqCall:"Звонок",reqHot:"СРОЧНО: звонок",reqObjs:"Объекты из подборки",
dirRange:(a,b)=>`${a} – ${b}`},
en:{tagline:"Your Property. Your Italy.",nav1:"Property",nav2:"Investment",nav3:"Lido di Jesolo",nav4:"Concierge",nav5:"About",nav6:"Contact",
heroEyebrow:"Personal property search • Italy",heroH1a:"Your Property.",heroH1b:"Your Italy.",heroLead:"We find apartments, villas and estates in the Veneto region and across Italy: seaside apartments in Lido di Jesolo, homes in Venice, Treviso, Padua and the thermal spa towns. We search the entire market and represent only you.",
ctaQuiz:"Get your selection",ctaJesolo:"10 homes in Jesolo",fact1:"years in Italy",fact3:"introductory consultation",photoCredit:"photo: partner agency",
dirEyebrow:"Current selections",dirH:"5 cities in the Veneto region",dirP:"From Adriatic beaches to villas in the Prosecco hills. Tap a destination to start your selection.",
selEyebrow:"Quick selection",selH:"Homes that match your brief",selP:"Live listings only, no auctions. The catalogue is refreshed every week; we confirm price and availability before every viewing.",
magEyebrow:"Catalogue · Lido di Jesolo",magH:"10 seaside homes, current as of today",magP:"Leave your details and open the catalogue right away. We will email you the PDF version.",magL1:"Two- and three-bedroom apartments, beachfront in Lido di Jesolo",magL2:"Photos, size, bedrooms, price and features of each home",magL3:"A free 30-minute consultation on the Veneto region",
fName:"Name",fPhone:"Phone with country code",consent:"I consent to the processing of my personal data under the GDPR (Reg. EU 2016/679) and Italian Legislative Decree 196/2003.",magBtn:"Open the catalogue",magPdf:"Get the PDF on WhatsApp",
invEyebrow:"Investment property",invH:"Villas, estates, penthouses",invP:"Prime properties from €700k: palazzi in Venice and Treviso, Venetian villas, Abano penthouses and beachfront apartments in Jesolo.",
howEyebrow:"How we work",howH:"From brief to keys",s1b:"Brief and selection",s1s:"You answer 6 questions; we prepare a personal selection.",s2b:"Video tours",s2s:"An online tour of any home; we also arrange on-site viewings.",s3b:"Checks and negotiation",s3s:"Documents, land registry, debts and charges are checked before the purchase begins.",s4b:"Notary",s4s:"We accompany the purchase from choosing the home to signing the deed of sale at the notary with an interpreter, and stay in touch afterwards.",
whyEyebrow:"Why us, not an agency",whyH:"On the buyer's side",w1b:"Independent of any agency",w1s:"An agency sells its own listings. We search the whole market and represent only you.",w2b:"Every side of the property",w2s:"The real cost, taxes, notary, commissions and VAT, before you pay a deposit.",w3b:"One consultant in your language",w3s:"No middlemen: your assistant deals with the Italian side directly.",w4b:"Trusted partners",w4s:"Lawyer, notary, developers and property managers we have worked with for years.",
pkEyebrow:"Services and fees",pkH:"Choose your format",pkP:"Start with a free consultation: budget, region and the steps of buying.",p1e:"First step",p1h:"30-minute consultation",p1c:"Free",p1l1:"Regions and price levels",p1l2:"Purchase and running costs",p1l3:"An action plan",book:"Book",
p2e:"Full service",p2h:"Complete search and assistance",p2c:"from €3,200",p2l1:"Market analysis and search to your brief",p2l2:"Viewings with your consultant",p2l3:"Debt and charge checks",p2l4:"Assistance up to the notarial deed of sale",order:"Order",
p3e:"Law and tax",p3h:"Lawyer consultation",p3c:"On request",p3l1:"How buying works in Italy",p3l2:"Property taxes and running costs",p3l3:"Residence permit and relocation",ask:"Request",pkNote:"The full-service fee depends on the property.",
cH:"Before, during and after",cP:"One contact for everything about your home and your life in Italy.",c1:"Before buying",c1a:"Brief and selection",c1b:"Online tours",c1c:"Viewing trip, hotel, transfer",c1d:"Codice fiscale and bank account",c2:"The purchase",c2a:"Price negotiation",c2b:"Land registry and document checks",c2c:"Lawyers",c2d:"Interpreter at the notary",c3:"After buying",c3a:"Home security",c3b:"Turnkey interiors",c3c:"Seasonal rentals",c3d:"Cleaning",c3e:"Property management",c4:"Life in Italy",c4a:"The best cities and resorts",c4b:"Multilingual schools",c4c:"Universities",c4d:"Community and travel",
aEyebrow:"Your consultant",aH:"Natalia Prykhodko",aP1:"I have lived in Italy for over 20 years and work across the Veneto: Jesolo, Venice, Padua, Treviso, Abano Terme and other Italian cities.",aP2:"I follow the local market every day and pick the best offers on price, condition and location. Since 2009 I have run the ItaliaGid portal.",st1:"years in Italy",st2:"ItaliaGid founded",st3:"languages",rEyebrow:"Client reviews",
jH:"Buyer's journal",jP:"How buying property in Italy works, and what to check before paying a deposit.",
kEyebrow:"Contact",kH:"Write to us",kP:"We reply on WhatsApp or Telegram within one working day.",kAddr:"Address",kWa:"Message on WhatsApp",kTg:"Open Telegram",footNote:"Property photos: partner agencies. Prices and availability confirmed before each viewing.",
back:"Back",next:"Next",show:"Show my selection",step:"Step",of:"of",
q1:"Where are you looking?",q2:"What type of property?",q3:"Your budget",q4:"Bedrooms and size",q5:"What matters to you?",q6:"Where should we send the selection?",
any:"Any destination",anyType:"Any type",bedsMin:"At least this many bedrooms",m2min:"Size from, m²",optional:"optional",multi:"you can choose several",
msgr:"Messenger",call:"Best time for a call",callToday:"Today at 11:00 Moscow (09:00 Italy)",callTomorrow:"Tomorrow at 11:00 Moscow (09:00 Italy)",callLater:"Later, message me first",
errPick:"Choose an option to continue.",errContact:"Enter a phone number or an email.",errConsent:"Please consent to the processing of your personal data.",
privacyT:"How we use your data",privacy:["Your data (name, phone, email, search criteria) is used only to find property and contact you.","Data controller: Natalia Prykhodko, VAT IT04281740276, Lido di Jesolo (VE). Contact: italiagid@gmail.com.","Legal basis: your consent (Reg. EU 2016/679, Legislative Decree 196/2003). We do not share your data with third parties without your consent; you can ask us to delete it at any time."],
exTitle:"Example",exBrief:"Lido di Jesolo · budget up to €700k · 2+ bedrooms. Answer 6 questions to see homes for your own brief.",
found:(n)=>`Homes found: ${n}`,few:(n)=>`We found ${n} of the 5–7 homes for your brief. We will find the rest personally: some offers never reach the portals.`,none:"The catalogue has no homes matching all your criteria right now. We can search personally or suggest wider criteria.",
sendWa:"Send my request on WhatsApp",sendMail:"Send by email",copy:"Copy the selection",copied:"Selection copied",indiv:"Personal search",edit:"Change my brief",
beds:"bd",baths:"ba",from:"from",vat:"+ VAT",asof:`Current as of ${ASOF} · availability confirmed on request`,ask2:"Ask on WhatsApp",match:"Matches",
waObj:(o)=>`Hello Natalia! I'm interested in ${o.r}: ${CITY[o.c].en}, ${o.z}, ${o.b?o.b+" bedrooms, ":""}${o.m} m², ${fmt(o.p,"en")}. I'd like more details and a video tour.`,
waPack:{pack1:"Hello Natalia! I'd like to book the free 30-minute consultation on buying property in Italy.",pack2:"Hello Natalia! I'm interested in the full search and assistance package. Could you tell me more?",pack3:"Hello Natalia! I'd like to request a consultation with a lawyer on buying property in Italy.",contact:"Hello Natalia! I'm writing from the Italy Property Concierge website."},
magDone:(n)=>`Lido di Jesolo catalogue: ${n} homes, current as of ${ASOF}.`,magWaText:(nm,em)=>`Hello Natalia! I'm ${nm||"—"}. Please send the PDF "10 homes in Lido di Jesolo" to ${em||"my email"}.`,
reqT:"Selection request",reqName:"Name",reqPhone:"Phone",reqMsgr:"Messenger",reqCall:"Call",reqHot:"URGENT: call",reqObjs:"Homes in the selection",
dirRange:(a,b)=>`${a} – ${b}`},
it:{tagline:"Your Property. Your Italy.",nav1:"Immobili",nav2:"Investimenti",nav3:"Lido di Jesolo",nav4:"Concierge",nav5:"Il progetto",nav6:"Contatti",
heroEyebrow:"Ricerca immobiliare personalizzata • Italia",heroH1a:"Your Property.",heroH1b:"Your Italy.",heroLead:"Selezioniamo appartamenti, ville e tenute in Veneto e in Italia: appartamenti al mare a Lido di Jesolo, case a Venezia, Treviso, Padova e nelle località termali. Cerchiamo su tutto il mercato e rappresentiamo solo te.",
ctaQuiz:"Ricevi la tua selezione",ctaJesolo:"10 immobili a Jesolo",fact1:"anni in Italia",fact3:"consulenza conoscitiva",photoCredit:"foto: agenzia partner",
dirEyebrow:"Selezioni aggiornate",dirH:"5 città del Veneto",dirP:"Dalle spiagge dell'Adriatico alle ville sulle colline del Prosecco. Tocca una destinazione per iniziare la selezione.",
selEyebrow:"Selezione rapida",selH:"Immobili per la tua richiesta",selP:"Solo annunci attivi, nessuna asta. Il catalogo si aggiorna ogni settimana; prezzo e disponibilità confermati prima di ogni visita.",
magEyebrow:"Catalogo · Lido di Jesolo",magH:"10 case al mare, aggiornate a oggi",magP:"Lascia i tuoi contatti e apri subito il catalogo. Ti invieremo la versione PDF via e-mail.",magL1:"Appartamenti con 2 o 3 camere, dal fronte mare a Lido di Jesolo",magL2:"Foto, superficie, camere, prezzo e caratteristiche di ogni immobile",magL3:"Consulenza gratuita di 30 minuti sul Veneto",
fName:"Nome",fPhone:"Telefono con prefisso",consent:"Acconsento al trattamento dei dati personali ai sensi del GDPR (Reg. UE 2016/679) e del D.Lgs. 196/2003.",magBtn:"Apri il catalogo",magPdf:"Ricevi il PDF su WhatsApp",
invEyebrow:"Immobili da investimento",invH:"Ville, tenute, attici",invP:"Immobili di pregio da €700 mila: palazzi a Venezia e Treviso, ville venete, attici ad Abano e appartamenti fronte mare a Jesolo.",
howEyebrow:"Come lavoriamo",howH:"Dalla richiesta alle chiavi",s1b:"Richiesta e selezione",s1s:"Rispondi a 6 domande e prepariamo una selezione personale.",s2b:"Video-visite",s2s:"Visita online di qualsiasi immobile; organizziamo anche le visite sul posto.",s3b:"Verifiche e trattativa",s3s:"Documenti, catasto, debiti e gravami verificati prima di avviare la compravendita.",s4b:"Notaio",s4s:"Ti accompagniamo dalla scelta dell'immobile alla firma del rogito dal notaio con un interprete, e restiamo in contatto dopo l'acquisto.",
whyEyebrow:"Perché noi e non un'agenzia",whyH:"Dalla parte di chi compra",w1b:"Indipendenti dalle agenzie",w1s:"Un'agenzia vende i propri immobili. Noi cerchiamo su tutto il mercato e rappresentiamo solo te.",w2b:"L'immobile da ogni lato",w2s:"Costo reale, imposte, notaio, provvigioni e IVA, prima di versare la caparra.",w3b:"Un consulente nella tua lingua",w3s:"Senza intermediari: la tua assistente tratta direttamente con gli interlocutori italiani.",w4b:"Partner affidabili",w4s:"Avvocato, notaio, costruttori e società di gestione con cui lavoriamo da anni.",
pkEyebrow:"Servizi e costi",pkH:"Scegli il formato",pkP:"Inizia con una consulenza gratuita: budget, zona e passaggi dell'acquisto.",p1e:"Primo passo",p1h:"Consulenza di 30 minuti",p1c:"Gratuita",p1l1:"Zone e livelli di prezzo",p1l2:"Costi di acquisto e di gestione",p1l3:"Un piano d'azione",book:"Prenota",
p2e:"Chiavi in mano",p2h:"Ricerca completa e assistenza",p2c:"da €3.200",p2l1:"Analisi di mercato e ricerca su misura",p2l2:"Visite con il consulente",p2l3:"Verifica di debiti e gravami",p2l4:"Assistenza fino al rogito notarile",order:"Richiedi",
p3e:"Diritto e fisco",p3h:"Consulenza avvocato",p3c:"Su richiesta",p3l1:"Come si compra in Italia",p3l2:"Imposte e costi di gestione",p3l3:"Permesso di soggiorno e trasferimento",ask:"Richiedi",pkNote:"Il costo del pacchetto completo dipende dall'immobile.",
cH:"Prima, durante e dopo",cP:"Un solo contatto per tutto ciò che riguarda la tua casa e la vita in Italia.",c1:"Prima dell'acquisto",c1a:"Richiesta e selezione",c1b:"Visite online",c1c:"Viaggio per le visite, hotel, transfer",c1d:"Codice fiscale e conto in banca",c2:"L'acquisto",c2a:"Trattativa sul prezzo",c2b:"Verifica catastale e documentale",c2c:"Avvocati",c2d:"Interprete dal notaio",c3:"Dopo l'acquisto",c3a:"Sorveglianza della casa",c3b:"Arredamento chiavi in mano",c3c:"Affitti stagionali",c3d:"Pulizie",c3e:"Gestione immobiliare",c4:"Vivere in Italia",c4a:"Le città e le località più belle",c4b:"Scuole multilingue",c4c:"Università",c4d:"Community e viaggi",
aEyebrow:"La tua consulente",aH:"Natalia Prykhodko",aP1:"Vivo in Italia da oltre 20 anni e lavoro in tutto il Veneto: Jesolo, Venezia, Padova, Treviso, Abano Terme e in altre città italiane.",aP2:"Seguo ogni giorno il mercato locale e seleziono le migliori offerte per prezzo, stato e posizione. Dal 2009 curo il portale ItaliaGid.",st1:"anni in Italia",st2:"nasce ItaliaGid",st3:"lingue",rEyebrow:"Recensioni dei clienti",
jH:"Rivista dell'acquirente",jP:"Come funziona l'acquisto di una casa in Italia e cosa verificare prima della caparra.",
kEyebrow:"Contatti",kH:"Scrivici",kP:"Rispondiamo su WhatsApp o Telegram entro un giorno lavorativo.",kAddr:"Indirizzo",kWa:"Scrivi su WhatsApp",kTg:"Apri Telegram",footNote:"Foto degli immobili: agenzie partner. Prezzi e disponibilità confermati prima di ogni visita.",
back:"Indietro",next:"Avanti",show:"Mostra la selezione",step:"Passo",of:"di",
q1:"Dove cerchi casa?",q2:"Che tipo di immobile?",q3:"Il tuo budget",q4:"Camere e superficie",q5:"Cosa conta per te?",q6:"Dove inviamo la selezione?",
any:"Qualsiasi zona",anyType:"Qualsiasi tipo",bedsMin:"Camere da letto, almeno",m2min:"Superficie da, m²",optional:"facoltativo",multi:"puoi sceglierne più di uno",
msgr:"Messenger",call:"Quando ti chiamiamo",callToday:"Oggi alle 11:00 Mosca (09:00 Italia)",callTomorrow:"Domani alle 11:00 Mosca (09:00 Italia)",callLater:"Più tardi, scrivetemi",
errPick:"Scegli un'opzione per continuare.",errContact:"Inserisci telefono o e-mail.",errConsent:"Serve il consenso al trattamento dei dati personali.",
privacyT:"Come usiamo i dati",privacy:["I dati (nome, telefono, e-mail, criteri di ricerca) servono solo per la ricerca immobiliare e per contattarti.","Titolare: Natalia Prykhodko, P.IVA 04281740276, Lido di Jesolo (VE). Contatto: italiagid@gmail.com.","Base giuridica: il tuo consenso (Reg. UE 2016/679, D.Lgs. 196/2003). Non cediamo i dati a terzi senza consenso; puoi chiederne la cancellazione in qualsiasi momento."],
exTitle:"Esempio",exBrief:"Lido di Jesolo · budget fino a €700 mila · da 2 camere. Rispondi a 6 domande per vedere gli immobili per la tua richiesta.",
found:(n)=>`Immobili trovati: ${n}`,few:(n)=>`Per la tua richiesta abbiamo trovato ${n} immobili su 5–7. Gli altri li cerchiamo su misura: alcune offerte non arrivano sui portali.`,none:"Al momento nel catalogo non ci sono immobili con tutti i tuoi criteri. Possiamo cercare su misura o proporti criteri più ampi.",
sendWa:"Invia la richiesta su WhatsApp",sendMail:"Invia via e-mail",copy:"Copia la selezione",copied:"Selezione copiata",indiv:"Ricerca su misura",edit:"Modifica la richiesta",
beds:"cam.",baths:"bagni",from:"da",vat:"+ IVA",asof:`Aggiornato al ${ASOF} · disponibilità da confermare`,ask2:"Chiedi su WhatsApp",match:"Corrispondenze",
waObj:(o)=>`Buongiorno Natalia! Mi interessa l'immobile ${o.r}: ${CITY[o.c].it}, ${o.z}, ${o.b?o.b+" camere, ":""}${o.m} m², ${fmt(o.p,"it")}. Vorrei maggiori dettagli e una video-visita.`,
waPack:{pack1:"Buongiorno Natalia! Vorrei prenotare la consulenza gratuita di 30 minuti sull'acquisto di una casa in Italia.",pack2:"Buongiorno Natalia! Mi interessa il pacchetto completo di ricerca e assistenza. Può darmi più dettagli?",pack3:"Buongiorno Natalia! Vorrei richiedere una consulenza con un avvocato sull'acquisto di un immobile in Italia.",contact:"Buongiorno Natalia! Le scrivo dal sito Italy Property Concierge."},
magDone:(n)=>`Catalogo Lido di Jesolo: ${n} immobili, aggiornato al ${ASOF}.`,magWaText:(nm,em)=>`Buongiorno Natalia! Sono ${nm||"—"}. Mi invia il PDF "10 immobili a Lido di Jesolo" a ${em||"la mia e-mail"}?`,
reqT:"Richiesta di selezione",reqName:"Nome",reqPhone:"Telefono",reqMsgr:"Messenger",reqCall:"Chiamata",reqHot:"URGENTE: chiamata",reqObjs:"Immobili della selezione",
dirRange:(a,b)=>`${a} – ${b}`}
};

const REVIEWS = [
 {n:"Евгений",ru:"Давно думал о переезде в Италию и виде на жительство, но не знал, с чего начать. Обратился к Наталье после великолепного отдыха на Сардинии, который она организовала, и потому что ценю профессионализм её публикаций.",en:"I had long been thinking about moving to Italy and a residence permit, but didn't know where to start. I turned to Natalia after the wonderful holiday in Sardinia she organised, and because I value the professionalism of her posts.",it:"Pensavo da tempo di trasferirmi in Italia e al permesso di soggiorno, ma non sapevo da dove cominciare. Mi sono rivolto a Natalia dopo la splendida vacanza in Sardegna che ha organizzato e perché apprezzo la professionalità dei suoi post."},
 {n:"Мария",ru:"Чётко и по сути ответила на вопросы каждого участника встречи: плюсы, минусы и нюансы покупки недвижимости и получения ВНЖ. Огромный объём информации. Теперь — личная встреча.",en:"Clear, to-the-point answers to every participant's questions: the pros, cons and details of buying property and getting a residence permit. A huge amount of information. Next step: a personal meeting.",it:"Risposte chiare e puntuali alle domande di ogni partecipante: pro, contro e dettagli dell'acquisto e del permesso di soggiorno. Tantissime informazioni. Ora un incontro di persona."},
 {n:"Татьяна",ru:"Наталья, спасибо вам и вашей команде за профессионализм и оперативность! Вы очень быстро помогли нам найти замечательные апартаменты.",en:"Natalia, thank you and your team for your professionalism and speed! You helped us find wonderful apartments very quickly.",it:"Natalia, grazie a lei e al suo team per la professionalità e la rapidità! Ci avete aiutato a trovare in pochissimo tempo un appartamento splendido."},
 {n:"Екатерина",ru:"После консультации всё встало на свои места: появился чёткий план. Разговор с профессионалом намного эффективнее поиска в интернете, особенно когда речь о налогах другой страны.",en:"After the consultation everything fell into place and I had a clear plan. Talking to a professional is far more effective than searching online, especially about another country's taxes.",it:"Dopo la consulenza tutto è andato al suo posto e ho un piano chiaro. Parlare con una professionista è molto più efficace che cercare online, soprattutto sulle tasse di un altro paese."}
];
const REVIEW_NOTE={ru:"",en:"Translated from Russian",it:"Tradotto dal russo"};

const JOURNAL = {
ru:[{e:"Property finder",h:"Зачем покупателю личный консультант",p:["Агентство в Италии обычно получает комиссию и от продавца, и от покупателя, и показывает прежде всего свои объекты.","Property finder ищет по всему рынку, включая предложения, которые не попадают на порталы, и защищает только интересы покупателя: цену, сроки и условия сделки."]},
{e:"До задатка",h:"Что проверить до задатка",p:["Соответствие квартиры кадастровому плану и разрешениям (conformità urbanistica e catastale) и отсутствие самовольных перестроек (abuso edilizio).","Долги по кондоминиуму, ипотеки и обременения, класс энергоэффективности и реальные расходы на содержание."]},
{e:"Процесс",h:"Как проходит покупка в Италии",p:["Codice fiscale → письменное предложение (proposta d'acquisto) → предварительный договор (compromesso) с задатком → нотариальный акт (rogito).","Нотариус в Италии — нейтральное лицо. Поэтому покупателю нужен свой консультант и, при необходимости, юрист."]}],
en:[{e:"Property finder",h:"Why a buyer needs a personal consultant",p:["In Italy an agency usually earns commission from both seller and buyer, and shows its own listings first.","A property finder searches the whole market, including offers that never reach the portals, and protects only the buyer: price, timing and terms."]},
{e:"Before the deposit",h:"What to check before paying a deposit",p:["That the home matches the land-registry plan and permits (conformità urbanistica e catastale), with no unauthorised works (abuso edilizio).","Condominium debts, mortgages and charges, the energy class and the real running costs."]},
{e:"The process",h:"How buying in Italy works",p:["Codice fiscale → written offer (proposta d'acquisto) → preliminary contract (compromesso) with a deposit → notary deed (rogito).","The Italian notary is a neutral party, so the buyer needs their own consultant and, when needed, a lawyer."]}],
it:[{e:"Property finder",h:"Perché chi compra ha bisogno di un consulente",p:["In Italia l'agenzia di solito percepisce la provvigione da venditore e acquirente e propone prima i propri immobili.","Il property finder cerca su tutto il mercato, anche offerte che non arrivano sui portali, e tutela solo chi compra: prezzo, tempi e condizioni."]},
{e:"Prima della caparra",h:"Cosa verificare prima della caparra",p:["Conformità urbanistica e catastale dell'immobile e assenza di abusi edilizi.","Debiti condominiali, ipoteche e gravami, classe energetica e costi reali di gestione."]},
{e:"Il percorso",h:"Come si compra casa in Italia",p:["Codice fiscale → proposta d'acquisto → compromesso con caparra → rogito notarile.","Il notaio è una figura neutrale: per questo chi compra ha bisogno di un proprio consulente e, se serve, di un avvocato."]}]
};

let lang = "ru";
{ let saved=null; try{ saved=localStorage.getItem("ipc-lang"); }catch(e){}
  if(saved&&T[saved]) lang=saved;
  else { const bl=((navigator.languages&&navigator.languages[0])||navigator.language||"ru").toLowerCase().slice(0,2);
    lang = ["ru","uk","be","kk"].includes(bl) ? "ru" : bl==="it" ? "it" : "en"; } }
const q = {city:null,types:[],budget:null,beds:2,m2:"",wishes:[],name:"",phone:"",msgr:"WhatsApp",email:"",call:"later",consent:false};
let step = 0, userBrief = false;

function fmt(n,lg){ if(n==null) return {ru:"стоимость уточняется",en:"price to be confirmed",it:"prezzo da confermare"}[lg||lang]; const loc={ru:"ru-RU",en:"en-GB",it:"it-IT"}[lg||lang]; return new Intl.NumberFormat(loc,{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n); }
function fmtShort(n){ if(n>=1e6){const v=(n/1e6).toFixed(n%1e6?1:0); return lang==="en"?`€${v}m`:lang==="it"?`€${v.replace(".",",")} mln`:`€${v.replace(".",",")} млн`;} const k=Math.round(n/1000); return lang==="en"?`€${k}k`:lang==="it"?`€${k} mila`:`€${k} тыс.`; }
function waLink(text){ return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function imgSrc(o){ return o.src || `https://pwm.im-cdn.it/image/${o.img}/m-c.jpg`; }
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>t.hidden=true,2200); }

function card(o,opts={}){
  const tr=T[lang], c=CITY[o.c][lang];
  const price = o.p==null ? `<small style="font-size:17px">${fmt(null)}</small>` : `${o.from?tr.from+" ":""}${fmt(o.p)}${o.vat?` <small>${tr.vat}</small>`:""}`;
  const spec = [o.m?`${o.m.toLocaleString(lang==="en"?"en-GB":lang==="it"?"it-IT":"ru-RU")} ${lang==="ru"?"м²":"m²"}`:"", o.b?`${o.b} ${tr.beds}`:"", o.ba?`${o.ba} ${tr.baths}`:""].filter(Boolean).map(s=>`<span>${s}</span>`).join("");
  const tags = o.tg.map(k=>`<span class="tag">${TAG[k][lang]}</span>`).join("");
  const match = opts.score? `<span class="match">${tr.match}: ${opts.hits.map(k=>TAG[k][lang]).join(", ")}</span>`:"";
  return `<article class="card${opts.arched?" arched":""}">
    <div class="ph" data-fallback="${esc(c)}"><img src="${imgSrc(o)}" alt="${esc(TYPE[o.t][lang]+", "+c+", "+o.z)}" loading="lazy" onerror="this.parentNode.classList.add('noimg')"><span class="ref">${o.r}</span><span class="credit">${tr.photoCredit}</span></div>
    <div class="body">
      <span class="place">${esc(c)} · ${esc(o.z)}</span>
      <h3>${TYPE[o.t][lang]}</h3>
      <div class="price num">${price}</div>
      <div class="spec num">${spec}</div>
      <p class="desc">${esc(o.d[lang])}</p>
      <div class="tags">${tags}</div>
      ${match}
      <div class="foot">
        <span class="asof">${tr.asof}</span>
        <a class="btn btn-wa btn-sm" href="${waLink(tr.waObj(o))}" target="_blank" rel="noopener">${tr.ask2}</a>
      </div>
    </div></article>`;
}

function cityRows(list){
  return Object.keys(CITY).map(k=>{
    const its=list.filter(x=>x.o.c===k); if(!its.length) return "";
    return `<div class="cityrow"><div class="rowhead"><h3>${esc(CITY[k][lang])} <span class="muted num" style="font-size:16px">· ${its.length}</span></h3><div class="rownav"><button type="button" class="rowbtn" data-dir="-1" aria-label="←">←</button><button type="button" class="rowbtn" data-dir="1" aria-label="→">→</button></div></div><div class="hscroll">${its.map(x=>card(x.o,x.opts||{})).join("")}</div></div>`;
  }).join("");
}

/* matching */
function search(b){
  const bud = BUDGET.find(x=>x.k===b.budget);
  let res = L.filter(o=>{
    if(b.city && o.c!==b.city) return false;
    if(b.types.length && !b.types.includes(o.t)) return false;
    if(o.b==null || o.b < b.beds) return false;           // drop: fewer bedrooms than asked / unknown
    if(b.m2 && o.m < +b.m2) return false;
    if(bud && bud.max && o.p!=null && o.p > bud.max*1.1) return false; // max 10% over budget
    if(bud && bud.min && o.p!=null && o.p < bud.min*0.9) return false;
    return true;
  }).map(o=>{ const hits=b.wishes.filter(w=>o.tg.includes(w)); return {o,hits,score:hits.length}; });
  res.sort((a,z)=> z.score-a.score || (a.o.p??Infinity)-(z.o.p??Infinity));
  return res.slice(0,7);
}

function briefText(b){
  const tr=T[lang], bud=BUDGET.find(x=>x.k===b.budget);
  return [b.city?CITY[b.city][lang]:tr.any, b.types.length?b.types.map(t=>TYPE[t][lang]).join(", "):tr.anyType, bud?bud[lang]:"", `${b.beds}+ ${tr.beds}`, b.m2?`≥ ${b.m2} m²`:"", b.wishes.map(w=>TAG[w][lang]).join(", ")].filter(Boolean).join(" · ");
}
function requestText(b,items){
  const tr=T[lang];
  const callTxt = b.call==="today"?`${tr.reqHot} — ${tr.callToday}`:b.call==="tomorrow"?`${tr.reqHot} — ${tr.callTomorrow}`:`${tr.reqCall}: ${tr.callLater}`;
  return `${tr.reqT} — Italy Property Concierge
${briefText(b)}
${tr.reqName}: ${b.name||"—"}
${tr.reqPhone}: ${b.phone||"—"} (${tr.reqMsgr}: ${b.msgr})
E-mail: ${b.email||"—"}
${callTxt}
${tr.reqObjs}: ${items.length?items.map(x=>`${x.o.r} (${fmt(x.o.p)})`).join(", "):"—"}`;
}

function renderResults(){
  const tr=T[lang], note=document.getElementById("resultNote"), grid=document.getElementById("results");
  if(!userBrief){
    const ex = search({city:"jesolo",types:[],budget:"b2",beds:2,m2:"",wishes:["sea"]}).slice(0,6);
    note.className="result-note";
    note.innerHTML=`<p class="brief"><span class="example-badge">${tr.exTitle}</span>${tr.exBrief}</p><div class="result-actions"><button class="btn btn-primary btn-sm" type="button" data-open-quiz>${tr.ctaQuiz}</button></div>`;
    grid.innerHTML=cityRows(ex.map(x=>({o:x.o,opts:{score:x.score,hits:x.hits}})));
    return;
  }
  const items=search(q), n=items.length, req=requestText(q,items);
  const msg = n>=5? tr.found(n) : n>0? tr.few(n) : tr.none;
  const mail = `mailto:${encodeURIComponent(q.email||"")}?cc=${NAT_EMAIL}&subject=${encodeURIComponent("Italy Property Concierge — "+tr.reqT)}&body=${encodeURIComponent(req)}`;
  note.className = "result-note"+(n<5?" warn":"");
  note.innerHTML = `<div style="display:grid;gap:6px;min-width:0"><b>${msg}</b><p class="brief">${esc(briefText(q))}</p></div>
   <div class="result-actions">
     <a class="btn btn-wa btn-sm" href="${waLink(req)}" target="_blank" rel="noopener">${n<5?tr.indiv:tr.sendWa}</a>
     ${q.email?`<a class="btn btn-ghost btn-sm" href="${mail}">${tr.sendMail}</a>`:""}
     <button class="btn btn-ghost btn-sm" type="button" id="copyReq">${tr.copy}</button>
     <button class="btn btn-ghost btn-sm" type="button" data-open-quiz>${tr.edit}</button>
   </div>`;
  grid.innerHTML = cityRows(items.map(x=>({o:x.o,opts:{score:x.score,hits:x.hits}})));
  document.getElementById("copyReq").onclick=()=>{ copyText(req); };
}
function copyText(txt){
  try{ navigator.clipboard.writeText(txt).then(()=>toast(T[lang].copied),()=>fallbackCopy(txt)); }catch(e){ fallbackCopy(txt); }
}
function fallbackCopy(txt){ const ta=document.createElement("textarea"); ta.value=txt; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy"); toast(T[lang].copied);}catch(e){} ta.remove(); }

/* directions */
function renderDirs(){
  const tr=T[lang];
  document.getElementById("dirs").innerHTML = Object.keys(CITY).map(k=>{
    const n=L.filter(o=>o.c===k).length; const ps=L.filter(o=>o.c===k&&o.p!=null).map(o=>o.p);
    return `<button class="dir" type="button" data-city="${k}"><span class="eyebrow">${lang==="ru"?"В каталоге":lang==="en"?"In catalogue":"In catalogo"}: ${n}</span><h3>${CITY[k][lang]}</h3><span class="km">${CITY[k].km[lang]}</span><span class="range num">${(ps.length?tr.dirRange(fmtShort(Math.min(...ps)),fmtShort(Math.max(...ps))):fmt(null))}</span></button>`;
  }).join("") + `<button class="dir" type="button" data-open-quiz><span class="eyebrow">${lang==="ru"?"Вся Италия":lang==="en"?"All of Italy":"Tutta Italia"}</span><h3>${lang==="ru"?"Свободный запрос":lang==="en"?"Open request":"Richiesta libera"}</h3><span class="km">${lang==="ru"?"другой город или регион":lang==="en"?"another city or region":"un'altra città o regione"}</span><span class="range">${lang==="ru"?"Опишите, что ищете →":lang==="en"?"Tell us what you need →":"Raccontaci cosa cerchi →"}</span></button>`;
}

/* quiz */
const STEPS=["q1","q2","q3","q4","q5","q6"];
function chipBtn(key,val,label,pressed){ return `<button type="button" class="chip" data-k="${key}" data-v="${val}" aria-pressed="${pressed}">${esc(label)}</button>`; }
function renderStep(){
  const tr=T[lang];
  document.getElementById("qStep").textContent=`${tr.step} ${step+1} ${tr.of} ${STEPS.length}`;
  document.getElementById("qBar").style.width=`${(step+1)/STEPS.length*100}%`;
  document.getElementById("qTitle").textContent=tr[STEPS[step]];
  document.getElementById("qErr").textContent="";
  document.getElementById("qBack").style.visibility = step? "visible":"hidden";
  document.getElementById("qNext").textContent = step===STEPS.length-1? tr.show : tr.next;
  let h="";
  if(step===0){ h=`<div class="chips">${Object.keys(CITY).map(k=>chipBtn("city",k,CITY[k][lang],q.city===k)).join("")}${chipBtn("city","any",tr.any,q.city==="any")}</div>`; }
  if(step===1){ h=`<div class="chips">${Object.keys(TYPE).map(k=>chipBtn("types",k,TYPE[k][lang],q.types.includes(k))).join("")}</div><p class="muted" style="font-size:13px;margin-top:10px">${tr.anyType} — ${tr.optional}</p>`; }
  if(step===2){ h=`<div class="chips">${BUDGET.map(b=>chipBtn("budget",b.k,b[lang],q.budget===b.k)).join("")}</div>`; }
  if(step===3){ h=`<div class="qgrid"><div><p style="font-size:14px;font-weight:600;margin-bottom:8px">${tr.bedsMin}</p><div class="chips">${[1,2,3,4].map(n=>chipBtn("beds",n,n===4?"4+":String(n),q.beds===n)).join("")}</div></div>
    <label class="f"><span>${tr.m2min} <span class="muted" style="font-weight:400">(${tr.optional})</span></span><input type="number" id="qM2" min="20" step="5" inputmode="numeric" value="${esc(q.m2)}" placeholder="80"></label></div>`; }
  if(step===4){ h=`<div class="chips">${Object.keys(TAG).map(k=>chipBtn("wishes",k,TAG[k][lang],q.wishes.includes(k))).join("")}</div><p class="muted" style="font-size:13px;margin-top:10px">${tr.multi} · ${tr.optional}</p>`; }
  if(step===5){ h=`<div style="display:grid;gap:14px">
    <div class="qgrid"><label class="f"><span>${tr.fName}</span><input type="text" id="qName" autocomplete="name" value="${esc(q.name)}"></label>
    <label class="f"><span>${tr.msgr}</span><select id="qMsgr">${["WhatsApp","Telegram","Viber"].map(m=>`<option${q.msgr===m?" selected":""}>${m}</option>`).join("")}</select></label></div>
    <div class="qgrid"><label class="f"><span>${tr.fPhone}</span><input type="tel" id="qPhone" autocomplete="tel" placeholder="+7 …" value="${esc(q.phone)}"></label>
    <label class="f"><span>E-mail</span><input type="email" id="qEmail" autocomplete="email" placeholder="name@mail.com" value="${esc(q.email)}"></label></div>
    <div><p style="font-size:14px;font-weight:600;margin-bottom:8px">${tr.call}</p><div class="chips">${chipBtn("call","today",tr.callToday,q.call==="today")}${chipBtn("call","tomorrow",tr.callTomorrow,q.call==="tomorrow")}${chipBtn("call","later",tr.callLater,q.call==="later")}</div></div>
    <label class="consent"><input type="checkbox" id="qConsent"${q.consent?" checked":""}><span>${tr.consent}</span></label>
    ${privacyBlock()}
  </div>`; }
  document.getElementById("qBody").innerHTML=h;
}
function privacyBlock(){ const tr=T[lang]; return `<details class="privacy"><summary>${tr.privacyT}</summary><div>${tr.privacy.map(p=>`<p>${esc(p)}</p>`).join("")}</div></details>`; }
function readStep(){
  if(step===3){ const v=document.getElementById("qM2").value.trim(); q.m2=v; }
  if(step===5){ q.name=document.getElementById("qName").value.trim(); q.phone=document.getElementById("qPhone").value.trim(); q.email=document.getElementById("qEmail").value.trim(); q.msgr=document.getElementById("qMsgr").value; q.consent=document.getElementById("qConsent").checked; }
}
function validStep(){
  const tr=T[lang], err=document.getElementById("qErr");
  if(step===0 && !q.city){ err.textContent=tr.errPick; return false; }
  if(step===2 && !q.budget){ err.textContent=tr.errPick; return false; }
  if(step===5){ if(!q.phone && !q.email){ err.textContent=tr.errContact; return false; } if(!q.consent){ err.textContent=tr.errConsent; return false; } }
  return true;
}
function openQuiz(city){ if(city){ q.city=city; step=1; } else step=0; document.getElementById("quizOv").hidden=false; renderStep(); document.getElementById("qNext").focus(); }
function closeQuiz(){ document.getElementById("quizOv").hidden=true; }
document.getElementById("qBody").addEventListener("click",e=>{
  const b=e.target.closest(".chip"); if(!b) return;
  const k=b.dataset.k, v=b.dataset.v;
  if(k==="types"||k==="wishes"){ const a=q[k]; const i=a.indexOf(v); i>=0?a.splice(i,1):a.push(v); b.setAttribute("aria-pressed",String(i<0)); return; }
  if(step===5){ readStep(); }
  q[k] = k==="beds"? +v : v;
  renderStep();
});
document.getElementById("qNext").onclick=()=>{
  readStep(); if(!validStep()) return;
  if(step<STEPS.length-1){ step++; renderStep(); return; }
  if(q.city==="any") q.city=null;
  userBrief=true; closeQuiz(); renderResults();
  document.getElementById("selection").scrollIntoView({behavior:"smooth"});
};
document.getElementById("qBack").onclick=()=>{ readStep(); if(step>0){ step--; renderStep(); } };
document.getElementById("qClose").onclick=closeQuiz;
document.getElementById("quizOv").addEventListener("click",e=>{ if(e.target.id==="quizOv") closeQuiz(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !document.getElementById("quizOv").hidden) closeQuiz(); });
document.addEventListener("click",e=>{
  const rb=e.target.closest(".rowbtn"); if(rb){ const s=rb.closest(".cityrow").querySelector(".hscroll"); s.scrollBy({left:(+rb.dataset.dir)*Math.max(200,s.clientWidth*0.8),behavior:"smooth"}); return; }
  const o=e.target.closest("[data-open-quiz]"); if(o){ openQuiz(); return; }
  const d=e.target.closest(".dir"); if(d){ openQuiz(d.dataset.city); }
});

/* lead magnet */
document.getElementById("magForm").addEventListener("submit",e=>{
  e.preventDefault();
  const tr=T[lang], nm=document.getElementById("mName").value.trim(), ph=document.getElementById("mPhone").value.trim(), em=document.getElementById("mEmail").value.trim();
  const err=document.getElementById("mErr");
  if(!ph && !em){ err.textContent=tr.errContact; return; }
  if(!document.getElementById("mConsent").checked){ err.textContent=tr.errConsent; return; }
  err.textContent="";
  magState={nm,ph,em}; renderMag();
  document.getElementById("magOut").hidden=false;
  document.getElementById("magOut").scrollIntoView({behavior:"smooth"});
});
let magState=null;
function renderMag(){
  if(!magState) return;
  const tr=T[lang], items=L.filter(o=>o.c==="jesolo").sort((a,b)=>(a.p??Infinity)-(b.p??Infinity));
  document.getElementById("magBrief").textContent=tr.magDone(items.length);
  document.getElementById("magWa").href=waLink(tr.magWaText(magState.nm,magState.em)+(magState.ph?`\n${tr.reqPhone}: ${magState.ph}`:""));
  document.getElementById("magGrid").innerHTML=cityRows(items.map(o=>({o})));
}

/* static blocks */
function renderInvest(){ document.getElementById("investGrid").innerHTML=cityRows(L.filter(o=>o.inv && (o.p==null||o.p>=700000)).sort((a,b)=>(b.p??0)-(a.p??0)).map(o=>({o,opts:{arched:true}}))); }
function renderReviews(){ document.getElementById("reviews").innerHTML=REVIEWS.map(r=>`<figure><blockquote>${esc(r[lang])}</blockquote><figcaption>${esc(r.n)}${REVIEW_NOTE[lang]?` · <span class="muted">${REVIEW_NOTE[lang]}</span>`:""}</figcaption></figure>`).join(""); }
function renderJournal(){ document.getElementById("journalList").innerHTML=JOURNAL[lang].map(a=>`<details><summary><span class="eyebrow">${esc(a.e)}</span><h3>${esc(a.h)}</h3><span class="more">${lang==="ru"?"Читать":lang==="en"?"Read":"Leggi"}</span></summary><div class="txt">${a.p.map(p=>`<p>${esc(p)}</p>`).join("")}</div></details>`).join(""); }
function renderWaButtons(){ const tr=T[lang]; document.querySelectorAll("[data-wa]").forEach(a=>a.href=waLink(tr.waPack[a.dataset.wa])); document.getElementById("waTop").href=waLink(tr.waPack.contact); }
function renderMagPrivacy(){
  const f=document.getElementById("magForm"); const old=f.querySelector("details.privacy"); if(old) old.remove();
  f.querySelector(".consent").insertAdjacentHTML("afterend",privacyBlock());
}

function applyLang(){
  const tr=T[lang];
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i]").forEach(el=>{ const v=tr[el.dataset.i]; if(typeof v==="string") el.textContent=v; });
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
  const facts=document.querySelectorAll(".hero .facts > span b"); if(facts[2]) facts[2].textContent = lang==="ru"?"30 минут":lang==="it"?"30 minuti":"30 min";
  renderDirs(); renderResults(); renderInvest(); renderReviews(); renderJournal(); renderWaButtons(); renderMagPrivacy(); renderMag();
  if(!document.getElementById("quizOv").hidden) renderStep();
}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{ lang=b.dataset.lang; try{localStorage.setItem("ipc-lang",lang);}catch(e){} applyLang(); });
applyLang();

/* Italy Property Concierge — Dynamic Catalog Auto-Loader + Email Leads + City Fallback Photos
   Source: https://github.com/goncharenkoivann/italy-catalog-updater */
(function() {
  var FEED_URL = 'https://raw.githubusercontent.com/goncharenkoivann/italy-catalog-updater/main/catalog-data.json';
  var LEAD_EMAIL = 'italiagid@gmail.com';
  var CITY_FALLBACK = {
    jesolo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    venezia: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80',
    treviso: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=80',
    padova: 'https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=900&q=80',
    abano: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
  };

  function applyCityFallbacks() {
    if (typeof L !== 'undefined' && Array.isArray(L)) {
      for (var i = 0; i < L.length; i++) {
        if (!L[i].img && CITY_FALLBACK[L[i].c]) {
          L[i].img = CITY_FALLBACK[L[i].c];
        }
      }
    }
    document.querySelectorAll('.card img, .c-img img').forEach(function(img) {
      if (img.dataset.ipcBound) return;
      img.dataset.ipcBound = '1';
      img.addEventListener('error', function() {
        var cardEl = img.closest('[data-city], .card');
        var txt = (cardEl ? cardEl.textContent : '').toLowerCase();
        var fb = CITY_FALLBACK.jesolo;
        if (txt.indexOf('венец') !== -1 || txt.indexOf('venez') !== -1 || txt.indexOf('venice') !== -1) fb = CITY_FALLBACK.venezia;
        else if (txt.indexOf('тревиз') !== -1 || txt.indexOf('trevis') !== -1) fb = CITY_FALLBACK.treviso;
        else if (txt.indexOf('паду') !== -1 || txt.indexOf('padov') !== -1 || txt.indexOf('padua') !== -1) fb = CITY_FALLBACK.padova;
        else if (txt.indexOf('абано') !== -1 || txt.indexOf('abano') !== -1) fb = CITY_FALLBACK.abano;
        if (img.src !== fb) img.src = fb;
      });
    });
  }

  function rerender() {
    if (typeof renderDirs === 'function') renderDirs();
    if (typeof renderMag === 'function') renderMag();
    if (typeof renderInvest === 'function') renderInvest();
    if (typeof renderResults === 'function') renderResults();
    setTimeout(applyCityFallbacks, 150);
  }

  function bindLeadEmail() {
    var form = document.getElementById('magForm');
    if (!form || form.dataset.ipcEmailBound) return;
    form.dataset.ipcEmailBound = '1';
    form.addEventListener('submit', function() {
      var name = (document.getElementById('mName') || {}).value || '';
      var phone = (document.getElementById('mPhone') || {}).value || '';
      var email = (document.getElementById('mEmail') || {}).value || '';
      var consent = (document.getElementById('mConsent') || {}).checked;
      if (!consent || (!phone.trim() && !email.trim())) return;
      fetch('https://formsubmit.co/ajax/' + LEAD_EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Новая заявка с каталога jesoloappartment.com/catalog',
          Имя: name.trim() || '—',
          Телефон: phone.trim() || '—',
          Email: email.trim() || '—',
          Страница: window.location.href
        })
      }).catch(function() {});
    });
  }

  applyCityFallbacks();
  bindLeadEmail();

  fetch(FEED_URL + '?t=' + Math.floor(Date.now() / 3600000))
    .then(function(r) { return r.ok ? r.json() : null; })
    .then(function(data) {
      if (!data || !Array.isArray(data.listings) || data.listings.length < 10) return;
      if (typeof L !== 'undefined' && Array.isArray(L)) {
        L.splice(0, L.length);
        for (var i = 0; i < data.listings.length; i++) {
          var item = data.listings[i];
          if (!item.img && CITY_FALLBACK[item.c]) item.img = CITY_FALLBACK[item.c];
          L.push(item);
        }
      }
      if (data.asof) {
        try { window.ASOF = data.asof; } catch (e) {}
        document.querySelectorAll('[data-asof], .asof-date').forEach(function(el) {
          el.textContent = data.asof;
        });
      }
      rerender();
    })
    .catch(function() { applyCityFallbacks(); });
})();
