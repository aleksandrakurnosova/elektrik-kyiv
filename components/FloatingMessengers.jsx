import { TELEGRAM_HREF, VIBER_HREF } from "../lib/site";
import { TelegramIcon, ViberIcon } from "./MessengerIcons";

// Плаваючі кнопки месенджерів над кнопкою «нагору», у тому ж стилі.
export default function FloatingMessengers() {
  return (
    <nav aria-label="Написати в месенджер" className="floating-messengers">
      <a aria-label="Написати в Telegram" className="floating-button floating-telegram" href={TELEGRAM_HREF} rel="noopener" target="_blank">
        <TelegramIcon />
      </a>
      <a aria-label="Написати у Viber" className="floating-button floating-viber" href={VIBER_HREF}>
        <ViberIcon />
      </a>
    </nav>
  );
}
