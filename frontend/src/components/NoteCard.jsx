import React from 'react';
import { motion } from 'framer-motion';

export default function NoteCard({ note, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 flex flex-col"
    >
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
        <p className="text-gray-600 mt-2 whitespace-pre-wrap">{note.content}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
        <span>{new Date(note.timestamp).toLocaleString()}</span>
        <button
          onClick={() => onDelete(note.noteId)}
          className="text-red-500 hover:text-red-600 font-medium"
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
}


