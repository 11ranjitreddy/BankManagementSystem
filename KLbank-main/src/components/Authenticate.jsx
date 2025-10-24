import React, { useState, useEffect } from 'react';
import DATA from '../data';
import { Dashboard } from './Dashboard';
import { LoginPage } from './LoginPage';
import { ClientDashboard } from './ClientDashboard';

export const Authenticate = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notif, setNotif] = useState({ message: '', style: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [client, setClient] = useState(null);

  // ✅ Initialize local storage with DATA if not exists
  useEffect(() => {
    const localUsers = localStorage.getItem('users');
    if (!localUsers) {
      localStorage.setItem('users', JSON.stringify(DATA));
    }
  }, []);

  const clients = JSON.parse(localStorage.getItem('users')) || [];

  // ✅ Login verification
  const isLoginSuccess = (email, password) => {
    const foundUser = clients.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setClient(foundUser);
      setIsAdmin(foundUser.isAdmin);
      setNotif('');
      return true;
    } else {
      setNotif({ message: 'Wrong username and password.', style: 'danger' });
      return false;
    }
  };

  // ✅ Handle login
  const login = (email, password) => {
    if (isLoginSuccess(email, password)) {
      localStorage.setItem('currentUser', JSON.stringify(client));
      setIsLoggedIn(true);
    }
  };

  // ✅ Handle logout
  const logout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    localStorage.removeItem('currentUser');
    setNotif({ message: 'You have logged out.', style: 'success' });
  };

  // ✅ Restore session if already logged in
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    if (storedUser) {
      setClient(storedUser);
      setIsLoggedIn(true);
      setIsAdmin(storedUser.isAdmin);
    }
  }, []);

  // ✅ Conditional rendering — separate Admin and Client dashboards
  if (isLoggedIn && client) {
    if (isAdmin) {
      // Admin Dashboard
      return <Dashboard users={clients} logoutHandler={logout} />;
    } else {
      // Client Dashboard
      return (
        <ClientDashboard
          client={client}
          users={clients}
          setClient={setClient}
          logout={logout}
        />
      );
    }
  }

  // ✅ Default (Login page)
  return <LoginPage loginHandler={login} notif={notif} isLoggedIn={isLoggedIn} />;
};
