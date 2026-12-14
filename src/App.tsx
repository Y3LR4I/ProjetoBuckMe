import { Sidebar } from './components/Sidebar/Sidebar';
import { Header } from './components/Header/Header';
import { BalanceCards } from './pages/Dashboard/BalanceCards';

function App() {
  return (
    <div className="app">
      <Header />

      <div className="app-body">
        <Sidebar />

        <main className="main-content">
          <section className="dashboard-content">
            <div className="dashboard-heading">
              <div>
                <h1>Visão geral</h1>
                <p>Acompanhe sua vida financeira.</p>
              </div>


              <div className="dashboard-period">
                Dezembro de 2026
              </div>
            </div>

            <BalanceCards />

          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
