# SwasthLink – Integrated Healthcare Platform

SwasthLink is a digital healthcare platform designed to improve communication and coordination between patients, doctors, and pharmacists.

## Active Portals

### 1. Patient Portal
- Patient registration and login.
- Manage personal profile information.
- View and manage appointments.
- Access prescriptions and medical records.
- Book doctor consultations.
- Video consultations.
- AI-powered symptom checking.

### 2. Doctor Portal
- Doctor login and dashboard.
- View and manage patient appointments.
- Accept or reject appointment requests.
- Manage patient consultations.
- Conduct video consultations.

### 3. Pharmacist Portal
- Pharmacist login and dashboard.
- Manage medicine inventory.
- Handle prescriptions.
- Track medicine availability.

### 4. Login Portal
- Central entry point for all three user roles.
- Separate access for patients, doctors, and pharmacists.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase
- PostgreSQL
- Vercel
- Jitsi video consultations

## Project Structure

```text
swasthlink/
├── login/
│   └── swasth-link-hub-main/
├── patient/
│   └── integration-user-main/
│       └── Patient/
│           └── heal-buddy-dash-65-main/
├── doctor/
│   └── doctor-main/
├── pharmacist/
│   └── pharmacist-main/
├── supabase/
├── build-all.mjs
├── vercel.json
└── README.md
```

## Deployment

The four portals are combined into one Vercel project.

| Portal | URL path |
|---|---|
| Login | `/` |
| Patient | `/patient/` |
| Doctor | `/doctor/` |
| Pharmacist | `/pharmacist/` |

## Build

From the project root, run:

```powershell
node build-all.mjs
```

## Production Deployment

```powershell
npx vercel --prod