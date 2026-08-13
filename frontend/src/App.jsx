import React, { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      {currentPage === 'login' ? (
        <Login onNavigate={handleNavigate} />
      ) : (
        <Register onNavigate={handleNavigate} />
      )}
    </>
  );
}

export default App;
