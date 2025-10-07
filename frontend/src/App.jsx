import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import Header from './components/Header.jsx';
import AddNote from './components/AddNote.jsx';
import NotesList from './components/NotesList.jsx';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
});

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get('/notes');
      setNotes(res.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleAdd = async (payload) => {
    try {
      const res = await api.post('/notes', payload);
      const newNote = res.data?.data;
      setNotes((prev) => [newNote, ...prev]);
      toast.success('Note added');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add note');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n.noteId !== id));
      toast.success('Note deleted');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete note');
    }
  };

  return (
    <div>
      <Toaster position="top-right" />
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <AddNote onAdd={handleAdd} />
        <NotesList notes={notes} loading={loading} onDelete={handleDelete} />
      </main>
    </div>
  );
}


