# AI Test Case Generator

Minimal web application that generates structured software test cases using the Groq API.

## Tech Stack

- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express.js
- LLM: Groq API (e.g., llama3-8b-8192)

## Setup Instructions

### 1. Install dependencies

```
npm install
```

### 2. Start server

```
node server.js
```

### 3. Open in browser

```
http://localhost:3000
```

--------------------------------------------------
## Deployment (Render / Railway)

This app is deployment-ready for common Node hosting platforms.

### Render

1. Push project to GitHub
2. Go to https://render.com
3. Create "New Web Service"
4. Connect repository
5. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Deploy

Render automatically sets the `PORT` environment variable.

### Railway

1. Push project to GitHub
2. Go to https://railway.app
3. Create "New Project" → Deploy from GitHub
4. Railway auto-detects Node
5. Deploy

### Vercel (Alternative)

For Vercel, use:

```
vercel
```

Vercel auto-detects Node projects.

--------------------------------------------------

## How It Works

1. Enter your Groq API key.
2. Enter a product idea or user story.
3. Click **Generate Test Cases**.
4. The backend calls the Groq API and returns structured test cases.

## Notes

- API keys are NOT stored on the server.
- All API requests are made dynamically using the key you provide.
- Uses async/await and proper error handling.

## Production Notes

- Uses dynamic `process.env.PORT` for hosting platforms
- Does NOT store API keys
- Safe to deploy publicly (users provide their own API keys)
