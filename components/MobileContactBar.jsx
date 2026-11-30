import { PHONE_HREF, TELEGRAM_HREF, VIBER_HREF } from "../lib/site";
import { PhoneIcon, TelegramIcon, ViberIcon } from "./MessengerIcons";

// Закріплена панель зв'язку внизу екрана — показується лише на мобільних.
export default function MobileContactBar() {
  return (
    <nav aria-label="Швидкий зв’язок" className="mobile-contact-bar">
      <a className="mobile-contact-call" href={PHONE_HREF}>
        <PhoneIcon />
        Подзвонити
      </a>
      <a className="mobile-contact-viber" href={VIBER_HREF}>
        <ViberIcon />
        Viber
      </a>
      <a className="mobile-contact-telegram" href={TELEGRAM_HREF} rel="noopener" target="_blank">
        <TelegramIcon />
        Telegram
      </a>
    </nav>
  );
}
