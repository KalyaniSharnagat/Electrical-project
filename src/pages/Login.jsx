import React, { useState } from 'react';
import '../styles.css';

const VALID_USERNAME = 'client';
const VALID_PASSWORD = 'password@123';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      localStorage.setItem('client_logged_in', 'true');
      onLogin();
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="login-section-pro">
      <h2 className="login-title-pro">Client Login</h2>
      <form className="login-form-pro" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="login-input-pro"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="login-input-pro"
        />
        <button type="submit" className="login-btn-pro">Login</button>
        {error && <div className="login-error-pro">{error}</div>}
      </form>
      <div style={{marginTop:'1rem',fontSize:'0.95rem',color:'#888'}}>Demo: client / password@123</div>
    </div>
  );
};

export default Login; 