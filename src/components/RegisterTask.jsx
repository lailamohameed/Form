import React, { useState } from 'react';

export default function RegisterTask() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes('@')) {
      setMessage('Invalid email format');
    } else if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
    } else {
      setMessage('Registration successful!');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Register</button>
      <p>{message}</p>
    </form>
  );
}
