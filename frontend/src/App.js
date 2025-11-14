import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Notes from './components/Notes';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Online Notes App - Demo</h2>
      {!token ? <Login onLogin={setToken}/> : <Notes token={token} onLogout={() => setToken(null)} />}
    </div>
  );
}

export default App;
