import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {activePage === "Dashboard" ? (
        <Dashboard setActivePage={setActivePage} />
      ) : (
        <main className="dashboard">
          <header className="topbar">
            <div>
              <h2>{activePage}</h2>
              <p>This section is under development.</p>
            </div>
          </header>
        </main>
      )}
    </div>
  );
}

export default App;