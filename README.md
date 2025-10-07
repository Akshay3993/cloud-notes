Cloud Notes App

Full-stack example using React + Tailwind (frontend) and Node.js + Express + DynamoDB (backend). Create, view, and delete notes stored in AWS DynamoDB.

Project Structure
```
/cloud-notes-app
 ├── /backend
 │     ├── index.js
 │     ├── package.json
 │     ├── env.example
 │     └── README.md
 ├── /frontend
 │     ├── /src
 │     │     ├── components/
 │     │     │     ├── Header.jsx
 │     │     │     ├── AddNote.jsx
 │     │     │     ├── NotesList.jsx
 │     │     │     └── NoteCard.jsx
 │     │     ├── App.jsx
 │     │     ├── main.jsx
 │     │     └── index.css
 │     ├── package.json
 │     ├── tailwind.config.js
 │     ├── vite.config.js
 │     ├── index.html
 │     ├── env.example
 │     └── README.md
 └── README.md
```

Backend Setup
1) Create DynamoDB table (AWS Console)
- Name: NotesTable
- Partition key: noteId (String)

2) Configure environment variables
- Copy backend/env.example to backend/.env and fill values:
  - AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION
  - TABLE_NAME=NotesTable
  - PORT=5000

3) Install and run backend
```bash
cd backend
npm install
npm run dev   # or: npm start
```

Frontend Setup
1) Configure API URL
- Copy frontend/env.example to frontend/.env and set:
  - VITE_API_URL=http://localhost:5000

2) Install and run frontend
```bash
cd frontend
npm install
npm run dev
```

Testing CRUD
- Add a note: appears instantly
- Delete a note: disappears instantly
- Refresh: notes are fetched from DynamoDB

Deployment Notes
- Frontend: host on S3/CloudFront or Amplify
- Backend: deploy to Lambda (API Gateway) or EC2. Ensure env vars and IAM permissions are configured. Update frontend .env with live API base URL.


