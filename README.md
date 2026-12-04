# PulseWorks AI

Full-stack task workspace starter built to match the supplied project specification.

## Requirements
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Run the backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Backend: http://localhost:5000

## Run the frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173

Create an account from the Signup page. New accounts have the `member` role.
To create an admin, update that user's `role` to `admin` in MongoDB.

## Environment
Set `MONGO_URI`, `JWT_SECRET`, and `PORT` in `server/.env`.
Uploaded images are stored in `server/uploads`.

## Main features
- Signup/login/logout with bcrypt password hashing and JWT bearer authentication
- Protected React routes and member/admin navigation
- Task create, list, filter, detail, update and delete
- PNG/JPG attachments with a 5 MB limit
- Admin-only user listing API and page
- AI summary and document-question UI are demo simulations

This is a starter implementation. Configure production secrets, HTTPS, rate limiting,
and persistent file/object storage before deployment.
