import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Application: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/signin');
      return;
    }

    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  if (!user) return null;

  return (
    <div className="app-container">
      <div className="app-content">
        <h1>Welcome to the application.</h1>
        <p className="user-info">Hello, {user.name}!</p>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </div>
  );
};

export default Application;
