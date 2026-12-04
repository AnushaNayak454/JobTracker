import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import {
  clearAuthSession,
  fetchCurrentUser,
  getStoredToken,
  getStoredUser,
  saveAuthSession,
} from './services/api';

function App() {
  const [user, setUser] = useState(() => getStoredUser());
  const [isCheckingAuth, setIsCheckingAuth] = useState(() => Boolean(getStoredToken()));

  const handleAuthSuccess = useCallback((token, authUser) => {
    saveAuthSession(token, authUser);
    setUser(authUser);
  }, []);

  const handleLogout = useCallback(() => {
    clearAuthSession();
    setUser(null);
  }, []);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setIsCheckingAuth(false);
      return;
    }

    let isMounted = true;
    fetchCurrentUser()
      .then((res) => {
        if (isMounted && res.user) {
          saveAuthSession(token, res.user);
          setUser(res.user);
        }
      })
      .catch(() => {
        if (isMounted) {
          clearAuthSession();
          setUser(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsCheckingAuth(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (isCheckingAuth) {
    return (
      <div className="auth-shell">
        <div className="empty-state" role="status">
          <div className="spinner" aria-hidden="true" />
          <p>Verifying session...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Dashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/login"
          element={
            user ? <Navigate to="/" replace /> : <Login onAuthSuccess={handleAuthSuccess} />
          }
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
