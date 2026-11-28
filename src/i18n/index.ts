import { getUserLanguage } from "../lib/telegram";

const uz = {
  tabStock: "Qoldiq",
  tabInbox: "Sharhlar",
  tabSettings: "Sozlamalar",
  loading: "Yuklanmoqda...",
  stockEmpty: "Do'kon ulanmagan. Sozlamalarda Uzum API tokenini kiriting.",
  goToSettings: "Do'konni ulash",
  stockSoon: "Do'kon ulandi. Qoldiqlar ro'yxati tez orada shu yerda chiqadi.",
  inboxEmpty: "Sharhlar va savollar shu yerda chiqadi.",
  settingsTitle: "Sozlamalar",
  shopsTitle: "Do'konlar",
  noShops: "Hali do'kon yo'q.",
  connectTitle: "Do'kon ulash",
  tokenLabel: "Uzum API tokeni",
  tokenPlaceholder: "Tokenni shu yerga qo'ying",
  tokenHelp: "Tokenni Uzum sotuvchi kabinetida oling: Sozlamalar → API kalitlar. Token shifrlangan holda saqlanadi.",
  connect: "Ulash",
  connecting: "Tekshirilmoqda...",
  connected: "Do'kon ulandi",
  remove: "O'chirish",
  removeConfirm: "Rostdan o'chirasizmi?",
  yes: "Ha",
  no: "Yo'q",
  tokenBad: "Token xato. Uni nusxalab, qayta qo'ying.",
  errInvalidToken: "Token noto'g'ri. Kabinetdan qayta nusxalab ko'ring.",
  errNoShops: "Bu token bilan birorta ham do'kon topilmadi.",
  errUzum: "Uzum hozir javob bermayapti. Birozdan keyin urinib ko'ring.",
  errAuth: "Kirish muddati tugadi. Ilovani yopib, qayta oching.",
  errUnknown: "Xatolik yuz berdi. Qayta urinib ko'ring.",
  serverDown: "Server bilan aloqa yo'q",
  openInTelegram: "Bu ilovani Telegram ichida oching.",
};

const ru: typeof uz = {
  tabStock: "Остатки",
  tabInbox: "Отзывы",
  tabSettings: "Настройки",
  loading: "Загрузка...",
  stockEmpty: "Магазин не подключён. Введите API-токен Uzum в настройках.",
  goToSettings: "Подключить магазин",
  stockSoon: "Магазин подключён. Список остатков скоро появится здесь.",
  inboxEmpty: "Здесь будут отзывы и вопросы.",
  settingsTitle: "Настройки",
  shopsTitle: "Магазины",
  noShops: "Магазинов пока нет.",
  connectTitle: "Подключить магазин",
  tokenLabel: "API-токен Uzum",
  tokenPlaceholder: "Вставьте токен сюда",
  tokenHelp: "Токен можно получить в кабинете продавца Uzum: Настройки → API-ключи. Токен хранится в зашифрованном виде.",
  connect: "Подключить",
  connecting: "Проверяем...",
  connected: "Магазин подключён",
  remove: "Удалить",
  removeConfirm: "Точно удалить?",
  yes: "Да",
  no: "Нет",
  tokenBad: "Токен не работает. Скопируйте и вставьте его заново.",
  errInvalidToken: "Неверный токен. Скопируйте его из кабинета ещё раз.",
  errNoShops: "По этому токену не найдено ни одного магазина.",
  errUzum: "Uzum сейчас не отвечает. Попробуйте чуть позже.",
  errAuth: "Сессия истекла. Закройте и снова откройте приложение.",
  errUnknown: "Произошла ошибка. Попробуйте ещё раз.",
  serverDown: "Нет связи с сервером",
  openInTelegram: "Откройте это приложение в Telegram.",
};

export type Texts = typeof uz;

export function pickTexts(lang: string | undefined): Texts {
  return lang?.startsWith("ru") ? ru : uz;
}

export const t: Texts = pickTexts(getUserLanguage());
