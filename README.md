# SHRINKRURL – URL Shortener

SHRINKRURL is a full-stack URL shortening web application that converts long URLs into short, easy-to-share links. It allows users to create custom short URLs, manage their generated links, and track the number of clicks.

## Features

- **URL Shortening:** Convert long URLs into short links.
- **Custom Short Codes:** Create personalized short URLs.
- **URL Redirection:** Redirect users to the original URL.
- **Click Tracking:** Track how many times each short link is visited.
- **Link Management:** View previously generated short URLs.
- **Database Storage:** Store URL mappings using MongoDB.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
SHRINKRURL/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Shishir0507/SHRINKRURL.git
```

2. Navigate to the project folder:

```bash
cd SHRINKRURL
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory and add your MongoDB connection string:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

5. Start the application:

```bash
npm start
```

6. Open your browser and visit:

```text
http://localhost:3000
```

## Learning Outcomes & Project Reflection

Building SHRINKRURL helped me understand how a frontend application communicates with a backend and how data is stored and retrieved using MongoDB.

During development, I worked with Express routes, database connectivity, URL generation, and redirection logic. I also faced issues with MongoDB connections and project configuration, which helped me understand how to troubleshoot backend errors.

I additionally implemented custom short codes and click tracking to make the application more useful.

This project gave me practical experience in building and connecting frontend and backend components in a full-stack web application.

---

**Developed as part of the Ascent Labs Internship – Task 4.**
