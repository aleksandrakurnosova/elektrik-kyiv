// Єдине джерело контактів і адреси сайту для компонентів, метаданих та schema.org.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://elektrik-kyiv.top"
).replace(/\/+$/, "");

export const BRAND = "Електрик Максим";

export const PHONE_DISPLAY = "+38 (066) 448-49-63";
export const PHONE_HREF = "tel:+380664484963";
export const PHONE_E164 = "+380664484963";

export const EMAIL = "elektrik.service.ua@gmail.com";

export const SEO_TITLE = "Електрик Київ — електромонтаж і резервне живлення | Електрик Максим";
export const SEO_DESCRIPTION =
  "Електрик у Києві та області: проводка, електрощити, підключення генератора з АВР, інвертора, акумуляторів і EcoFlow до мережі. Ціну фіксуємо після огляду.";

// Месенджери прив'язані до того ж номера. Telegram за номером відкривається,
// лише якщо в налаштуваннях приватності дозволено знаходити акаунт за номером.
export const VIBER_HREF = `viber://chat?number=${encodeURIComponent(PHONE_E164)}`;
export const TELEGRAM_HREF = `https://t.me/${PHONE_E164}`;
