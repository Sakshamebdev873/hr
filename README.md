# HR Hiring Dashboard

A full-stack hiring portal. Candidates apply with their resume and can check their application status. HR reviews applications and approves or rejects candidates from a dashboard.

## Features

### Candidate portal
- **Apply now** form: contact details, LinkedIn / GitHub / portfolio, college, graduation year, skills, experience, certifications, a short pitch, and a **resume upload**
- **Confirmation email** sent on submission (Nodemailer)
- **Track application** by email: Pending / Approved / Rejected

### HR portal
- HR login (JWT, bcrypt)
- Dashboard with overview, all applications, and a detailed candidate view
- **Approve / reject** candidates, which moves them to separate approved and rejected lists
- Feedback

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, Redux Toolkit, React Router, Bootstrap, React Toastify |
| Backend | Node.js, Express 5, PostgreSQL (`pg`), Multer, Nodemailer, JWT |

## API

| Route | Purpose |
|---|---|
| `/api/candidates` | List or submit applications (multipart, with resume) |
| `/api/approved_candidates` | Approved candidates |
| `/api/rejected_candidates` | Rejected candidates |
| `/api/track?email=` | Application status lookup |
| `/api/hr` | HR auth |

## Getting started

```bash
cd hr-backend
npm install
npm run dev          # http://localhost:5000

cd ../hr-frontend
npm install
npm run dev
```

`hr-backend/.env`:

```env
DATABASE_URL=postgresql://...
JWT_SECRET=your_secret
```
