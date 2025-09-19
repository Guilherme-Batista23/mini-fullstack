'use client';
import { useState } from 'react';
import { api } from '../lib/api'; 

export default function TaskForm({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!title.trim()) return;
  setLoading(true);
  try {
    await api('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title }),
    });
    setTitle('');
    onCreated();         // avisa a página pra recarregar a lista
  } catch (err: any) {
    console.error(err);
    alert(`Erro ao criar task: ${err?.message || err}`);
  } finally {
    setLoading(false);
  }
}


  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        placeholder="Nova task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 1, padding: 8, border: '1px solid #ccc', borderRadius: 6 }}
      />
      <button disabled={loading} style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: 6 }}>
        {loading ? 'Salvando...' : 'Adicionar'}
      </button>
    </form>
  );
}
