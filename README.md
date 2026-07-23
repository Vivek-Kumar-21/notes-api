# Notes API

A simple RESTful Notes API built with **Node.js**, **Express.js**, and **SQLite** following the **MVC (Model-View-Controller)** architecture.

## Features

- Create a note
- Get all notes
- Get a note by ID
- Update a note
- Delete a note
- Automatic `createdAt` and `updatedAt` timestamps
- SQLite database
- RESTful API design
- JSON request/response handling

## Tech Stack

- Node.js
- Express.js
- SQLite (`node:sqlite`)
- JavaScript (ES Modules)

## Getting Started

### Clone the repository

```bash
git clone <repository-url>
cd notes-api
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=3000
```

### Start the development server

```bash
npm run dev
```

The API will be available at:

```
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint     | Description             |
| ------ | ------------ | ----------------------- |
| GET    | `/`          | Home route              |
| GET    | `/notes`     | Get all notes           |
| GET    | `/notes/:id` | Get a note by ID        |
| POST   | `/notes`     | Create a new note       |
| PUT    | `/notes/:id` | Update an existing note |
| DELETE | `/notes/:id` | Delete a note           |

---

## Example Note

```json
{
  "id": 1,
  "title": "Learn Express.js",
  "createdAt": "2026-07-24 18:30:15",
  "updatedAt": "2026-07-24 18:45:42"
}
```

---

## Project Structure

```text
src/
├── config/
│   └── db.js
├── controllers/
│   └── noteController.js
├── database/
│   └── notes.db
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── noteModel.js
├── routes/
│   └── noteRoutes.js
└── server.js
```

---

## HTTP Status Codes

| Status                      | Meaning                        |
| --------------------------- | ------------------------------ |
| `200 OK`                    | Request completed successfully |
| `201 Created`               | Resource created successfully  |
| `400 Bad Request`           | Invalid request data           |
| `404 Not Found`             | Requested note was not found   |
| `500 Internal Server Error` | Unexpected server error        |

---

## License

This project was built for learning and educational purposes.
