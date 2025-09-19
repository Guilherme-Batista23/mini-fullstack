'use client';
import { useEffect, useState } from 'react';
import { api } from '../lib/api'; 

type Task = { id: number; title: string; done: boolean; createdAt: string };

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await api<Task[]>('/tasks');
      setTasks(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleDone(id: number, done: boolean) {
    await api(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ done: !done }) });
    load();
  }

  async function remove(id: number) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks/${id}`, { method: 'DELETE' });
    load();
  }

  if (loading) return <p>Carregando...</p>;
  if (!tasks.length) return <p>Nenhuma task ainda. Crie a primeira! ✅</p>;

  return (
    <ul style={{ display: 'grid', gap: 8 }}>
      {tasks.map((t) => (
        <li key={t.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={t.done} onChange={() => toggleDone(t.id, t.done)} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#666' : 'inherit' }}>{t.title}</span>
          </div>
          <button onClick={() => remove(t.id)} style={{ color: '#c00' }}>Excluir</button>
        </li>
      ))}
    </ul>
  );
}
