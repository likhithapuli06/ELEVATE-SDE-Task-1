# CredVault – Certificate Issuing & Verification Platform

CredVault is a modern, responsive frontend web application built for **ELEVATE SDE Internship – Task 2**. It provides an end-to-end workflow for submitting certificate requests, tracking application statuses, verifying issued credentials, and managing approvals or revocations through a protected admin dashboard.

---

## Features

- **Public Portal (`/`)**: Clean dark glassmorphism hero with direct navigation to request, track, and verify credentials.
- **Certificate Request (`/request`)**: Form validation (required fields + exact 10-digit phone check), complete list of all 28 Indian States and 8 Union Territories, unique sequential Application ID generation (`APP-0001`, `APP-0002`, ...), and instant LocalStorage persistence.
- **Application Tracking (`/track`)**: Real-time lookup by Application ID displaying applicant name, ID, submission date, and status badge (`Pending`, `Approved`, `Rejected`).
- **Certificate Verification (`/verify`)**: Public credential lookup by Certificate ID showing holder details, issued date, and authenticity state (`Valid` or `Revoked`).
- **Protected Admin Authentication (`/admin/login`)**: Session-backed login guard (`sessionStorage`) restricting access to administrative dashboards.
- **Applications Dashboard (`/admin/applications`)**: Review pending requests with **Issue** (generates unique `CERT-XXXX` ID and prevents duplicates) and **Reject** actions, search, status filtering, and live metrics.
- **Certificates Dashboard (`/admin/certificates`)**: Manage issued credentials, search/filter by status, and **Revoke** valid certificates with immediate reflection on the public verification page.

---

## Technologies Used

- **React.js** (ES6+ Functional Components & Hooks)
- **JSX**
- **Tailwind CSS**
- **React Router DOM**
- **Lucide React** (Icons)
- **LocalStorage & SessionStorage** (Client-side data persistence & admin session state)
- **Vite** (Build & development server)

---

## Project Folder Structure

```text
CredVault/
├── public/
│   └── favicon.svg
├── screenshots/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── StatusBadge.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── RequestCertificate.jsx
│   │   ├── TrackApplication.jsx
│   │   ├── VerifyCertificate.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── Applications.jsx
│   │   └── Certificates.jsx
│   ├── data/
│   │   └── dummyData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## Installation & Running Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/ELEVATE-SDE-Task-2.git
   cd ELEVATE-SDE-Task-2
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

---

## Demo Admin Credentials

Use the following credentials to access `/admin/login`:

- **Username:** `admin`
- **Password:** `admin`

---

## Screenshots

Create a `screenshots/` folder in the project root and save PNG/JPG captures of each screen using the filenames below so they render automatically in this README:

```bash
mkdir screenshots
```

1. **Home Page**  
   ![Home Page](screenshots/01-home-page.png)

2. **Request Certificate**  
   ![Request Certificate](screenshots/02-request-certificate.png)

3. **Track Application**  
   ![Track Application](screenshots/03-track-application.png)

4. **Verify Certificate**  
   ![Verify Certificate](screenshots/04-verify-certificate.png)

5. **Admin Login**  
   ![Admin Login](screenshots/05-admin-login.png)

6. **Applications Dashboard**  
   ![Applications Dashboard](screenshots/06-applications-dashboard.png)

7. **Certificates Dashboard**  
   ![Certificates Dashboard](screenshots/07-certificates-dashboard.png)

---

© 2026 CredVault. All rights reserved.
