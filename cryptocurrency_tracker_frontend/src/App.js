import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './index.css';
import './App.css';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import Dashboard from './routes/Dashboard';
import Markets from './routes/Markets';
import Portfolio from './routes/Portfolio';
import Alerts from './routes/Alerts';

// PUBLIC_INTERFACE
function App() {
  /** App root with Ocean Professional dark theme, top navigation, sidebar, and route views. */
  return (
    <Router>
      <div className="app-root" data-theme="dark">
        <TopNav />
        <div className="app-body">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/markets" element={<Markets />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/alerts" element={<Alerts />} />
              {/* Fallback */}
              <Route
                path="*"
                element={
                  <div className="card">
                    <h2>Page not found</h2>
                    <p>Return to <NavLink to="/">Dashboard</NavLink>.</p>
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
