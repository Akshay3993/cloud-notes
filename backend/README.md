Cloud Notes Backend (Express + DynamoDB)

Overview
This is the backend API for Cloud Notes, built with Node.js, Express, and AWS DynamoDB (AWS SDK v3). It provides endpoints to create, list, and delete notes.

Prerequisites
- Node.js 18+
- An AWS account with access keys
- A DynamoDB table named NotesTable with partition key noteId (String)

Environment
Create a .env file in this folder based on env.example:

Required variables:
- AWS_ACCESS_KEY_ID
- AWS_SECRET_ACCESS_KEY
- AWS_REGION (e.g., us-east-1)
- TABLE_NAME=NotesTable
- PORT=5000

Install & Run
```bash
cd backend
npm install
npm run dev   # or: npm start
```

API
- POST /notes
  - Body: { "title": string, "content": string }
  - Creates a note with fields: noteId (UUID), title, content, timestamp (ISO)
  - Response: { success: true, data: Note }

- GET /notes
  - Returns all notes sorted by timestamp desc
  - Response: { success: true, data: Note[] }

- DELETE /notes/:id
  - Deletes a note by noteId
  - Response: { success: true, message, id }

DynamoDB Table
- Table name: NotesTable
- Partition key: noteId (String)
- Default settings are fine

Notes
- Errors are returned as JSON with success: false and an error message
- CORS enabled for local development
- Logging via morgan


