import './header.css';
import { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';

import { Menu__icon, Logo__icon } from '../../assets/svgToJSX';

export default function Header() {
  const [isOpen, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__logo">
        <Logo__icon />
      </div>
      <nav className={`header__nav ${isOpen ? 'active' : ''}`} onClick={() => setOpen(false)}>
        <ul className="header__nav-list">
          <li className="header__nav-item">
            <Link to="#documents__wrapper" className="header__nav-item">
              Документы
            </Link>
          </li>

          <li className="header__nav-item">
            <Link to="#news__wrapper" className="header__nav-item">
              Новости
            </Link>
          </li>
          <li className="header__nav-item">
            <Link to="#gas__wrapper" className="header__nav-item">
              Газификация
            </Link>
          </li>
          <li className="header__nav-item">
            <Link to="#payment__wrapper" className="header__nav-item">
              Тарифы и оплата
            </Link>
          </li>
          <li className="header__nav-item">
            <Link to="#map__wrapper" className="header__nav-item">
              Карта
            </Link>
          </li>
          <li className="header__nav-item">
            <Link to="#contacts__wrapper" className="header__nav-item">
              Контакты
            </Link>
          </li>
        </ul>
      </nav>
      <button className="header__menu-button" onClick={() => setOpen(!isOpen)}>
        <Menu__icon />
      </button>
    </header>
  );
}
