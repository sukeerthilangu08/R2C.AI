# Notes Application

This is a full-stack notes application built with Node.js, Express, MongoDB, and a plain HTML/CSS/JS frontend.

## Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JSON Web Tokens (JWT) for authentication
- Jest for testing
- Docker

**Frontend:**
- HTML
- CSS
- JavaScript

## Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Create a `.env` file in the `backend` directory with the following variables:**
   ```
   PORT=3001
   MONGO_URI=<your_mongodb_connection_string>
   JWT_SECRET=<your_jwt_secret>
   ```

## Running Backend Locally

To run the backend server in development mode (with auto-reloading):

```bash
cd backend
npm run dev
```

The server will start on the port specified in your `.env` file (e.g., 3001).

## How to Run the Docker Container

1. **Build the Docker image:**
   ```bash
   cd backend
   docker build -t notes-backend .
   ```

2. **Run the Docker container:**
   ```bash
   docker run -p 3001:3001 -v $(pwd)/.env:/.env notes-backend
   ```

   Alternatively, you can use Docker Compose:
   ```bash
   cd backend
   docker-compose up
   ```

## Authentication Workflow

1. **Signup:** Create a new user by sending a `POST` request to `/api/auth/signup` with a `username` and `password`.
2. **Login:** Log in by sending a `POST` request to `/api/auth/login`. The API will return a JWT.
3. **Access Protected Routes:** To access protected routes (like the notes API), include the JWT in the `x-auth-token` header of your requests.

## Testing Instructions (Jest)

To run the unit tests for the backend:

```bash
cd backend
npm test
```

## Deployment Process

This project is not yet deployed. The deployment steps would be:

**Backend:**
1. Choose a hosting provider (e.g., Render, Heroku).
2. Connect your GitHub repository to the provider.
3. Configure the environment variables (`MONGO_URI`, `JWT_SECRET`) in the provider's dashboard.
4. Deploy the application.

**Frontend:**
1. Choose a hosting provider (e.g., Netlify, Vercel).
2. Connect your GitHub repository.
3. Configure the backend API URL in the frontend code.
4. Deploy the frontend.

## Challenges Faced (Optional)

- Setting up the initial project structure in a modular way.
- Ensuring the JWT authentication middleware correctly protects the routes.
- Mocking the database connection for the unit tests.
