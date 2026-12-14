
import { Wallet, TrendingUp, PiggyBank } from 'lucide-react';
import './BalanceCards.css';

const balances = [
  {
    title: 'Saldo inicial',
    value: 'R$ 3.000,00',
    description: 'No início do mês',
    icon: Wallet,
    type: 'initial',
  },
  {
    title: 'Saldo atual',
    value: 'R$ 4.500,00',
    description: 'Disponível nas contas',
    icon: TrendingUp,
    type: 'current',
  },
  {
    title: 'Saldo previsto',
    value: 'R$ 5.200,00',
    description: 'Após todas as efetivações',
    icon: PiggyBank,
    type: 'predicted',
  },
];

export function BalanceCards() {
  return (
    <section className="balance-grid">
      {balances.map((balance) => {
        const Icon = balance.icon;

        return (
          <article
            key={balance.type}
            className={`balance-card balance-${balance.type}`}
          >
            <div className="balance-card-top">
              <span>{balance.title}</span>

              <div className="balance-icon">
                <Icon size={20} />
              </div>
            </div>

            <h2>{balance.value}</h2>

            <p>{balance.description}</p>
          </article>
        );
      })}
    </section>
  );
}
