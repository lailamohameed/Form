import React, { useState } from 'react';

export default function ControlledInputTask() {
  const [username, setUsername] = useState('');

  return (
    <div>
      <label>Username
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <p>Current value: {username}</p>
    </div>
  );
}
