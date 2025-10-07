import React from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import NoteCard from './NoteCard.jsx';

export default function NotesList({ notes, loading, onDelete }) {
  if (loading) {
    return (
      <div className="text-center text-gray-500">Loading notes...</div>
    );
  }

  if (!notes?.length) {
    return (
      <div className="text-center text-gray-400">No notes yet. Add your first note above.</div>
    );
  }

  return (
    <LayoutGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AnimatePresence>
          {notes.map((n) => (
            <NoteCard key={n.noteId} note={n} onDelete={onDelete} />)
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}


