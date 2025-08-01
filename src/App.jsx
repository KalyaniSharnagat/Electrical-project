import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Work from './pages/Work';
import './styles.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setLoggedIn(localStorage.getItem('client_logged_in') === 'true');
    setIsAdmin(localStorage.getItem('admin_logged_in') === 'true');
  }, []);

  const handleLogin = () => {
    setLoggedIn(true);
  };
  const handleLogout = () => {
    setLoggedIn(false);
    localStorage.removeItem('client_logged_in');
  };
  // Example admin login handler (replace with your real logic)
  const handleAdminLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('admin_logged_in', 'true');
  };
  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('admin_logged_in');
  };

  return (
    <Router>
      <div className="app-container">

        <Header loggedIn={loggedIn} onLogout={handleLogout} isAdmin={isAdmin} onAdminLogout={handleAdminLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home loggedIn={loggedIn} isAdmin={isAdmin} />} />
            <Route path="/about" element={<About loggedIn={loggedIn} isAdmin={isAdmin} />} />
            <Route path="/services" element={<Services loggedIn={loggedIn} isAdmin={isAdmin} />} />
            <Route path="/contact" element={<Contact loggedIn={loggedIn} isAdmin={isAdmin} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} onAdminLogin={handleAdminLogin} />} />
            <Route path="/work" element={<Work loggedIn={loggedIn} isAdmin={isAdmin} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;