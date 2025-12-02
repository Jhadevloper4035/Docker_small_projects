# Notebooks REST API

A RESTful API for managing notebooks built with Node.js, Express, and MongoDB.

## Features

- ✅ Create, Read, Update, and Delete notebooks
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
MONGODB_URI=mongodb://localhost:27017/notebooks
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

### Create Notebook

**POST** `/api/notebooks`

**Request Body:**
```json
{
  "name": "My Notebook",
  "description": "Optional description"
}
```

**Response:** `201 Created`
```json
{
  "_id": "657abc123def456789012345",
  "name": "My Notebook",
  "description": "Optional description",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Response:** `400 Bad Request` (if name is missing)

---

### Get All Notebooks

**GET** `/api/notebooks`

**Response:** `200 OK`
```json
[
  {
    "_id": "657abc123def456789012345",
    "name": "My Notebook",
    "description": "Optional description",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Notebook by ID

**GET** `/api/notebooks/:id`

**Response:** `200 OK`
```json
{
  "_id": "657abc123def456789012345",
  "name": "My Notebook",
  "description": "Optional description",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Response:** `404 Not Found` (if notebook doesn't exist)

---

### Update Notebook

**PUT** `/api/notebooks/:id`

**Request Body:**
```json
{
  "name": "Updated Notebook Name",
  "description": "Updated description"
}
```

**Response:** `200 OK`
```json
{
  "_id": "657abc123def456789012345",
  "name": "Updated Notebook Name",
  "description": "Updated description",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

**Error Response:** `404 Not Found` (if notebook doesn't exist)

---

### Delete Notebook

**DELETE** `/api/notebooks/:id`

**Response:** `204 No Content` (successful deletion)

**Error Response:** `404 Not Found` (if notebook doesn't exist)

---

## Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:3000/health

# Create a notebook
curl -X POST http://localhost:3000/api/notebooks \
  -H "Content-Type: application/json" \
  -d '{"name":"My First Notebook","description":"Test description"}'

# Get all notebooks
curl http://localhost:3000/api/notebooks

# Get single notebook (replace ID)
curl http://localhost:3000/api/notebooks/657abc123def456789012345

# Update notebook (replace ID)
curl -X PUT http://localhost:3000/api/notebooks/657abc123def456789012345 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'

# Delete notebook (replace ID)
curl -X DELETE http://localhost:3000/api/notebooks/657abc123def456789012345
```

### Using Postman

Import the following endpoints into Postman:

1. **POST** `http://localhost:3000/api/notebooks`
2. **GET** `http://localhost:3000/api/notebooks`
3. **GET** `http://localhost:3000/api/notebooks/:id`
4. **PUT** `http://localhost:3000/api/notebooks/:id`
5. **DELETE** `http://localhost:3000/api/notebooks/:id`

## Project Structure

```
notebooks-api/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   └── notebookController.js # Business logic
├── models/
│   └── Notebook.js           # Mongoose schema
├── routes/
│   └── notebookRoutes.js     # API routes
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
| `MONGODB_URI` | MongoDB connection string | `mongodb://mongo:27017/notebooks` |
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

## License

ISC

## Author

Your Name

---

**Happy Coding! 🚀**
