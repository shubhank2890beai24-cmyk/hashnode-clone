# Hashnode Clone

A blogging platform for developers, built with MongoDB, Express, React and Node.js.

**Live site:** https://hashnode-clone-nu.vercel.app

**API:** https://hashnode-clone-ikx6.onrender.com/api/posts

The free backend sleeps when unused, so the first load can take about a minute.
## Features

- Register, log in and log out
- Write posts in Markdown with a live preview
- Save drafts or publish
- Edit and delete your own posts
- Tags, title search and public profiles

## How to run

You need Node.js and a MongoDB database.

```
git clone https://github.com/shubhank2890beai24-cmyk/hashnode-clone.git
cd hashnode-clone
```

### Backend

Create a file `server/.env`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_secret_text
```

Then run:

```
cd server
npm install
npx nodemon server.js
```

### Frontend

In a second terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173