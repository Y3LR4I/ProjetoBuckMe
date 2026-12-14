
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  Target,
  ChartNoAxesCombined,
  Settings,
  LogOut,
} from 'lucide-react';

import './Sidebar.css';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Receitas', icon: TrendingUp },
  { label: 'Despesas', icon: TrendingDown },
  { label: 'Contas', icon: Wallet },
  { label: 'Cartões de crédito', icon: CreditCard },
  { label: 'Transferências', icon: ArrowLeftRight },
  { label: 'Metas', icon: Target },
  { label: 'Gráficos e estatísticas', icon: ChartNoAxesCombined },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-navigation">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              title={item.label}
              className={`sidebar-item ${index === 0 ? 'active' : ''}`}
            >
              <Icon size={21} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-item" title="Configurações">
          <Settings size={21} />
          <span>Configurações</span>
        </button>

        <button className="sidebar-item" title="Sair">
          <LogOut size={21} />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}
