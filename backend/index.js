// Cloud Notes Backend - Express + DynamoDB (AWS SDK v3)
// Provides REST API to create, list, and delete notes.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');

// AWS SDK v3 clients and helpers
const { DynamoDBClient, PutItemCommand, ScanCommand, DeleteItemCommand } = require('@aws-sdk/client-dynamodb');
const { marshall, unmarshall } = require('@aws-sdk/util-dynamodb');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Configuration
const PORT = process.env.PORT || 5000;
const TABLE_NAME = process.env.TABLE_NAME || 'NotesTable';
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';

// Initialize DynamoDB client
const dynamoClient = new DynamoDBClient({ region: AWS_REGION });

// Health check
app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'Cloud Notes API is healthy' });
});

// POST /notes - Create a new note
app.post('/notes', async (req, res) => {
  try {
    const { title, content } = req.body || {};

    if (typeof title !== 'string' || typeof content !== 'string' || !title.trim() || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Both title and content are required.' });
    }

    const noteId = uuidv4();
    const timestamp = new Date().toISOString();

    const item = {
      noteId,
      title: title.trim(),
      content: content.trim(),
      timestamp,
    };

    const command = new PutItemCommand({
      TableName: TABLE_NAME,
      Item: marshall(item),
      ConditionExpression: 'attribute_not_exists(noteId)',
    });

    await dynamoClient.send(command);

    return res.status(201).json({ success: true, data: item });
  } catch (error) {
    // ConditionalCheckFailedException means duplicate ID (extremely unlikely with UUID v4)
    const status = error?.name === 'ConditionalCheckFailedException' ? 409 : 500;
    return res.status(status).json({ success: false, message: 'Failed to create note', error: error?.message || String(error) });
  }
});

// GET /notes - List all notes
app.get('/notes', async (_req, res) => {
  try {
    const command = new ScanCommand({ TableName: TABLE_NAME });
    const result = await dynamoClient.send(command);
    const items = (result.Items || []).map((it) => unmarshall(it));

    // Sort by timestamp descending for convenience
    items.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return res.json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch notes', error: error?.message || String(error) });
  }
});

// DELETE /notes/:id - Delete a note by ID
app.delete('/notes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: 'Note ID is required.' });
    }

    const command = new DeleteItemCommand({
      TableName: TABLE_NAME,
      Key: marshall({ noteId: id }),
      ConditionExpression: 'attribute_exists(noteId)',
    });

    await dynamoClient.send(command);
    return res.json({ success: true, message: 'Note deleted', id });
  } catch (error) {
    const status = error?.name === 'ConditionalCheckFailedException' ? 404 : 500;
    return res.status(status).json({ success: false, message: 'Failed to delete note', error: error?.message || String(error) });
  }
});

// Global 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Start server
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Cloud Notes API listening on port ${PORT}`);
});


