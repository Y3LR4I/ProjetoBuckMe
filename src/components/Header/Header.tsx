
import {
  Wallet,
  Bell,
  Search,
  UserCircle,
} from 'lucide-react';

import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo-icon">
          <Wallet size={22} />
        </div>
        <span>Buck Me</span>
      </div>

      <div className="header-actions">
        <button className="header-notification">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="header-divider" />

        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar movimentações..."
          />
        </div>

        <div className="header-divider" />

        <button className="header-profile">
          <UserCircle size={27} />
          <span>Minha conta</span>
        </button>
      </div>
    </header>
  );
}
