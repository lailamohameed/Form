import React, { useState } from 'react';
import WelcomeTask from './components/WelcomeTask.jsx';
import ControlledInputTask from './components/ControlledInputTask.jsx';
import RegisterTask from './components/RegisterTask.jsx';
import CounterButton from './components/CounterButton.jsx';
import UserCardTask from './components/UserCardTask.jsx';
import TodoListTask from './components/TodoListTask.jsx';

export default function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  return (
    <main>
      <h1>SW302 - Lab 9</h1>
      <section>
        <h2>Task 1 - Conditional Rendering</h2>
        <WelcomeTask />
      </section>
      <section>
        <h2>Task 2 - Controlled Input</h2>
        <ControlledInputTask />
      </section>
      <section>
        <h2>Task 3 - Form Handling &amp; Validation</h2>
        <RegisterTask />
      </section>
      <section>
        <h2>Task 4 - Passing Functions</h2>
        <p>Count: {count}</p>
        <CounterButton increase={increase} />
      </section>
      <section>
        <h2>Task 5 - Multiple State</h2>
        <UserCardTask />
      </section>
      <section>
        <h2>Task 6 - Rendering Lists</h2>
        <TodoListTask />
      </section>
    </main>
  );
}
