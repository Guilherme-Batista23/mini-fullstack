'use client';

import { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

export default function Page() {
  // quando "refresh" mudar, vamos remountar a lista
  const [refresh, setRefresh] = useState(0);

  function handleCreated() {
    // força re-montagem do TaskList (ele vai dar load de novo)
    setRefresh((n) => n + 1);
  }

  return (
    <main style={{ maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
        Tasks — Mini Fullstack
      </h1>

      <TaskForm onCreated={handleCreated} />
      <div style={{ height: 16 }} />

      {/* remonta quando "refresh" muda */}
      <TaskList key={refresh} />
    </main>
  );
}
