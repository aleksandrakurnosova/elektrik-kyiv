import BrandLogo from "./BrandLogo";
import { PHONE_DISPLAY, PHONE_HREF, TELEGRAM_HREF, VIBER_HREF } from "../lib/site";
import { TelegramIcon, ViberIcon } from "./MessengerIcons";

export default function Header() {
  return (
    <header className="site-header">
     <BrandLogo ariaLabel="Електрик Максим — на головну" />
     <nav aria-label="Головна навігація" className="desktop-nav">
      <a href="#services">
       Послуги
      </a>
      <a href="#backup-power">
       Резервне живлення
      </a>
      <a href="#gallery">
       Роботи
      </a>
      <a href="#contact">
       Контакти
      </a>
     </nav>
     <div className="header-contacts">
     <a aria-label="Написати у Viber" className="header-messenger header-viber" href={VIBER_HREF}>
      <ViberIcon />
     </a>
     <a aria-label="Написати в Telegram" className="header-messenger header-telegram" href={TELEGRAM_HREF} rel="noopener" target="_blank">
      <TelegramIcon />
     </a>
     <a className="header-phone" href={PHONE_HREF}>
      <span className="phone">
       {PHONE_DISPLAY}
      </span>
      {/* <span aria-hidden="true" className="phone-dot">
      </span> */}
     </a>
     </div>
    </header>
  );
}
