import React, { useState } from 'react';

export default function UserCardTask() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [show, setShow] = useState(false);

  return (
    <div>
      <label>Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>Age
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
      </label>
      <button onClick={() => setShow(!show)}>Toggle Info</button>
      {show && <p>{name} is {age} years old.</p>}
    </div>
  );
}
