# PROGRAMMER DZ — Local Prototype

This repository contains a minimal prototype for the Programmer DZ learning site:
- Dark professional frontend (HTML/CSS/JS) with AOS animations
- Node.js backend (Express) connected to MySQL for user auth and dashboard

Files:
- `public/` — frontend files: `index.html`, `login.html`, `dashboard.html`, `styles.css`, `scripts.js`
- `server.js` — Express server serving static site and simple APIs
- `db.sql` — DB schema (create database and `users` table)
- `scripts/init_admin.js` — helper to insert an admin user (reads `.env` values)
- `.env.example` — example environment variables

Setup (Windows PowerShell):

1. Copy `.env.example` to `.env` and update values (DB credentials and SESSION_SECRET).

```powershell
cd "c:\Users\frfix\Desktop\PROJECT1"
copy .env.example .env
# edit .env in your editor and set DB credentials
```

2. Install Node dependencies and create the DB schema

```powershell
npm install
# Create DB and table (run the SQL in your MySQL client):
# mysql -u root -p < db.sql
```

3. Initialize admin account (reads ADMIN_USER/ADMIN_PASS from `.env`)

```powershell
npm run init-admin
```

4. Start server

```powershell
npm start
# Open http://localhost:3000
```

Notes & security:
- The init script creates an admin user and hashes the password using bcrypt.
- For production: use secure SESSION_SECRET, enable HTTPS, and harden DB access.
