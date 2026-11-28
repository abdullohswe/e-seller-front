import { getUserLanguage } from "../lib/telegram";

const uz = {
  tabStock: "Qoldiq",
  tabInbox: "Sharhlar",
  tabSettings: "Sozlamalar",
  stockEmpty: "Do'kon ulanmagan. Sozlamalarda Uzum API tokenini kiriting.",
  inboxEmpty: "Sharhlar va savollar shu yerda chiqadi.",
  settingsTitle: "Sozlamalar",
  serverOk: "Server bilan aloqa bor",
  serverDown: "Server bilan aloqa yo'q",
  openInTelegram: "Bu ilovani Telegram ichida oching.",
};

const ru: typeof uz = {
  tabStock: "Остатки",
  tabInbox: "Отзывы",
  tabSettings: "Настройки",
  stockEmpty: "Магазин не подключён. Введите API-токен Uzum в настройках.",
  inboxEmpty: "Здесь будут отзывы и вопросы.",
  settingsTitle: "Настройки",
  serverOk: "Связь с сервером есть",
  serverDown: "Нет связи с сервером",
  openInTelegram: "Откройте это приложение в Telegram.",
};

export type Texts = typeof uz;

export function pickTexts(lang: string | undefined): Texts {
  return lang?.startsWith("ru") ? ru : uz;
}

export const t: Texts = pickTexts(getUserLanguage());
