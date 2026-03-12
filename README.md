# Library Management System API

A RESTful API for managing library book records, built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Features

- Add new books to the library
- View all book records
- Get book by ID
- Update book details
- Delete book records
- Search books by title or author
- Error handling with proper HTTP status codes

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Environment:** dotenv

## API Endpoints

| Method | Endpoint                            | Description        |
| ------ | ----------------------------------- | ------------------ |
| POST   | `/api/books`                        | Add a new book     |
| GET    | `/api/books`                        | Get all books      |
| GET    | `/api/books/:id`                    | Get book by ID     |
| PUT    | `/api/books/:id`                    | Update book details|
| DELETE | `/api/books/:id`                    | Delete book record |
| GET    | `/api/books/search?title=xyz`       | Search by title    |
| GET    | `/api/books/search?author=xyz`      | Search by author   |

## Book Schema

| Field           | Type   | Required | Notes                              |
| --------------- | ------ | -------- | ---------------------------------- |
| title           | String | Yes      |                                    |
| author          | String | Yes      |                                    |
| isbn            | String | Yes      | Unique                             |
| genre           | String | Yes      |                                    |
| publisher       | String | Yes      |                                    |
| publicationYear | Number | No       |                                    |
| totalCopies     | Number | Yes      | Must be positive                   |
| availableCopies | Number | No       | Default: 0                         |
| shelfLocation   | String | No       |                                    |
| bookType        | String | No       | Reference / Circulating            |
| status          | String | No       | Available / Checked Out (default: Available) |

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/library-management-api.git
   cd library-management-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/library?retryWrites=true&w=majority
   ```

4. Run the server:
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

5. The API will be available at `http://localhost:5000`

## Deployment

Deployed on **Render**: `<add-your-render-url-here>`
