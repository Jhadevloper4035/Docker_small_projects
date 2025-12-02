# Notes REST API

A RESTful API for managing notes built with Node.js, Express, and MongoDB.

## Features

- ✅ Create, Read, Update, and Delete notes
- ✅ Associate notes with notebooks
- ✅ Validate notebook existence
- ✅ MongoDB database integration
- ✅ Docker support for easy deployment
- ✅ Input validation
- ✅ Proper HTTP status codes
- ✅ Health check endpoint

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Docker** - Containerization

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or Docker)
- Docker & Docker Compose (optional)

## Installation

### Option 1: Run with Docker (Recommended)

1. Clone the repository
2. Start the application with Docker Compose:

```bash
docker-compose up -d
```

This will start both the MongoDB database and the Node.js API.

The API will be available at `http://localhost:3000`

### Option 2: Run Locally

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/notes
PORT=3000
NODE_ENV=development
```

3. Make sure MongoDB is running locally

4. Start the server:

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

### Health Check

**GET** `/health`

Returns `200` with text "up" if the server is running.

### Create Note

**POST** `/api/notes`

**Request Body:**
```json
{
  "title": "My First Note",
  "content": "This is the content of my note",
  "notebookId": "657abc123def456789012345"
}
```

**Note:** 
- `title` and `content` are required
- `notebookId` is optional
- If `notebookId` is provided but the notebook doesn't exist, returns `404`

**Response:** `201 Created`
```json
{
  "_id": "657def123abc456789012345",
  "title": "My First Note",
  "content": "This is the content of my note",
  "notebookId": "657abc123def456789012345",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` - If title or content is missing
- `404 Not Found` - If notebookId is provided but notebook doesn't exist

---

### Get All Notes

**GET** `/api/notes`

**Response:** `200 OK`
```json
[
  {
    "_id": "657def123abc456789012345",
    "title": "My First Note",
    "content": "This is the content of my note",
    "notebookId": "657abc123def456789012345",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Note by ID

**GET** `/api/notes/:id`

**Response:** `200 OK`
```json
{
  "_id": "657def123abc456789012345",
  "title": "My First Note",
  "content": "This is the content of my note",
  "notebookId": "657abc123def456789012345",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Response:** `404 Not Found` (if note doesn't exist)

---

### Update Note

**PUT** `/api/notes/:id`

**Request Body:**
```json
{
  "title": "Updated Note Title",
  "content": "Updated content",
  "notebookId": "657abc123def456789012345"
}
```

**Note:** 
- All fields are optional
- If `notebookId` is provided but the notebook doesn't exist, returns `404`

**Response:** `200 OK`
```json
{
  "_id": "657def123abc456789012345",
  "title": "Updated Note Title",
  "content": "Updated content",
  "notebookId": "657abc123def456789012345",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

**Error Responses:**
- `404 Not Found` - If note doesn't exist
- `404 Not Found` - If notebookId is provided but notebook doesn't exist

---

### Delete Note

**DELETE** `/api/notes/:id`

**Response:** `204 No Content` (successful deletion)

**Error Response:** `404 Not Found` (if note doesn't exist)

---

## API Specification Summary

| Method | Path | Required Fields | Optional Fields | Success | Error Codes |
|--------|------|----------------|-----------------|---------|-------------|
| POST | `/api/notes` | title, content | notebookId | 201 | 400, 404 |
| GET | `/api/notes` | - | - | 200 | - |
| GET | `/api/notes/:id` | - | - | 200 | 404 |
| PUT | `/api/notes/:id` | - | title, content, notebookId | 200 | 404 |
| DELETE | `/api/notes/:id` | - | - | 204 | 404 |
| GET | `/health` | - | - | 200 | - |

## Business Logic

### Note Creation (POST)
1. Validates that `title` and `content` are provided (returns 400 if missing)
2. If `notebookId` is provided, checks if the notebook exists (returns 404 if not)
3. Creates the note with the provided information
4. Returns 201 with the created note

### Note Retrieval (GET)
- **All Notes:** Returns array of all notes sorted by creation date (newest first)
- **Single Note:** Returns the note if found, 404 if not

### Note Update (PUT)
1. Checks if the note exists (returns 404 if not)
2. If `notebookId` is provided, validates the notebook exists (returns 404 if not)
3. Updates only the fields that are provided
4. Returns 200 with the updated note

### Note Deletion (DELETE)
1. Checks if the note exists (returns 404 if not)
2. Deletes the note
3. Returns 204 (no content)

## Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:3000/health

# Create a note (without notebook)
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"My Note","content":"Note content"}'

# Create a note (with notebook)
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"My Note","content":"Note content","notebookId":"657abc123def456789012345"}'

# Get all notes
curl http://localhost:3000/api/notes

# Get single note (replace ID)
curl http://localhost:3000/api/notes/657def123abc456789012345

# Update note (replace ID)
curl -X PUT http://localhost:3000/api/notes/657def123abc456789012345 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title"}'

# Delete note (replace ID)
curl -X DELETE http://localhost:3000/api/notes/657def123abc456789012345
```

### Using Postman

Import the following endpoints into Postman:

1. **POST** `http://localhost:3000/api/notes`
2. **GET** `http://localhost:3000/api/notes`
3. **GET** `http://localhost:3000/api/notes/:id`
4. **PUT** `http://localhost:3000/api/notes/:id`
5. **DELETE** `http://localhost:3000/api/notes/:id`
6. **GET** `http://localhost:3000/health`

## Project Structure

```
notes-api/
├── config/
│   └── database.js           # MongoDB connection
├── controllers/
│   └── noteController.js     # Business logic
├── models/
│   ├── Note.js               # Note schema
│   └── Notebook.js           # Notebook schema (for validation)
├── routes/
│   └── noteRoutes.js         # API routes
├── .dockerignore
├── .env                      # Environment variables
├── .gitignore
├── docker-compose.yml        # Docker Compose config
├── Dockerfile                # Docker config
├── package.json              # Dependencies
├── README.md                 # Documentation
└── server.js                 # Entry point
```

## Docker Commands

```bash
# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up -d --build

# Remove volumes (caution: deletes data)
docker-compose down -v
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://mongo:27017/notes` |
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## Notes on Notebook Integration

This API includes a Notebook model for validation purposes. When a `notebookId` is provided:
- The system checks if the notebook exists in the database
- If the notebook doesn't exist, the API returns a 404 error
- If notebooks service is down, the API will still function but won't be able to validate notebook IDs

To fully utilize this feature, you may want to:
1. Run the Notebooks API separately
2. Create notebooks first
3. Use the notebook IDs when creating/updating notes

## License

ISC

## Author

Your Name

---

**Happy Coding! 🚀**
