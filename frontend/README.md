Cloud Notes Frontend (React + Vite + Tailwind)

Overview
Modern, minimal UI for Cloud Notes. Communicates with the backend API to create, list, and delete notes stored in DynamoDB.

Prerequisites
- Node.js 18+
- Backend API running (default http://localhost:5000)

Environment
Create a .env file in this folder with:

VITE_API_URL=http://localhost:5000

Install & Run
```bash
cd frontend
npm install
npm run dev
```

Build
```bash
npm run build
npm run preview
```

UI Components
- Header: Gradient header with app title
- AddNote: Form to add notes
- NotesList: Grid of notes
- NoteCard: Single note with delete action


