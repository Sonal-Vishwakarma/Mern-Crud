# Mern-Crud: Book Store

A MERN practice app for managing books. Work in progress: the API can add a book; list, edit and delete are next.

## Stack
- **Client:** React, Vite, Tailwind CSS
- **Server:** Node.js, Express, MongoDB (Mongoose)

## API
| Method | Route | What it does |
|---|---|---|
| POST | `/book/addbook` | Saves a book (name, title, author, seller price, publish date) |

## Run locally
Needs MongoDB running on `mongodb://localhost:27017`.

```bash
# server (port 8000)
cd server
npm install
npm start

# client
cd client
npm install
npm run dev
```
