import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {
    await fetch('http://localhost:8080/auth/register', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email, password })
    });
    alert('registered (or already registered). Now login.');
  };

  const login = async () => {
    const res = await fetch('http://localhost:8080/auth/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) onLogin(data.token);
    else alert('login failed: ' + (data.error || JSON.stringify(data)));
  };

  return (
    <div style={{ maxWidth:400 }}>
      <h3>Login / Register</h3>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%', marginBottom:8}}/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%', marginBottom:8}}/>
      <button onClick={login}>Login</button>
      <button onClick={register} style={{ marginLeft: 8 }}>Register</button>
    </div>
  );
}
