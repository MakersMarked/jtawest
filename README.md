# JTA West — React + TypeScript + Vite

Full-stack property listings site.
**Frontend:** React 18 + TypeScript + Vite + React Router
**Backend:** Node.js + Express + MongoDB Atlas (Mongoose)

---

## Project Structure

```
jta-west/
├── frontend/                         # Vite + React + TSX
│   ├── index.html
│   ├── vite.config.ts                # Dev proxy: /api → localhost:3000
│   ├── tsconfig.json
│   ├── package.json
│   └── src/
│       ├── main.tsx                  # React entry point
│       ├── App.tsx                   # React Router root
│       ├── index.css                 # Global styles
│       ├── types/
│       │   └── property.ts           # Shared TypeScript interfaces
│       ├── api/
│       │   └── properties.ts         # Typed fetch layer
│       ├── pages/
│       │   ├── Listings.tsx          # Public investor view  /
│       │   └── Admin.tsx             # Admin portal          /admin
│       └── components/
│           ├── PropertyCard.tsx
│           ├── AddPropertyForm.tsx
│           ├── ManageList.tsx
│           └── Toast.tsx
├── backend/
│   ├── server.js
│   ├── .env                          # Your secrets — never commit
│   ├── routes/
│   │   └── properties.js
│   └── models/
│       └── Property.js
├── package.json                      # Backend scripts
└── .gitignore
```

---

## Setup

### 1. MongoDB Atlas
1. Go to https://cloud.mongodb.com → create free M0 cluster
2. Create a DB user, allow network access from 0.0.0.0/0
3. Copy your connection string

### 2. Configure backend environment
Edit `backend/.env`:
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/jta-west?retryWrites=true&w=majority
PORT=3000
ADMIN_PASSWORD=your-secure-password
CLIENT_URL=http://localhost:5173
```

### 3. Start the backend
```bash
npm install          # from root — installs backend deps
npm run dev:backend  # nodemon backend/server.js
```

### 4. Start the frontend
```bash
cd frontend
npm install
npm run dev          # Vite at http://localhost:5173
```

Or run both at once from root:
```bash
npm run dev          # concurrently runs backend + frontend
```

---

## Routes

| Path | Description |
|------|-------------|
| `/` | Public listings page |
| `/admin` | Password-protected admin portal |

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /api/properties | None | All listings |
| POST | /api/properties | adminPassword in body | Add listing |
| DELETE | /api/properties/:id | adminPassword in body | Remove listing |
| GET | /api/health | None | Server + DB status |

---

## Deploying

### Backend → Render
1. Push to GitHub
2. Render → New Web Service → connect repo
3. Build: `npm install` · Start: `npm start`
4. Add `.env` vars under Settings → Environment
5. Note your deployed URL: `https://jta-west-api.onrender.com`

### Frontend → Netlify
1. In `frontend/src/api/properties.ts`, set:
   ```ts
   const API_BASE = import.meta.env.VITE_API_URL ?? '/api'
   ```
2. In Netlify → Site Settings → Environment Variables, add:
   ```
   VITE_API_URL=https://jta-west-api.onrender.com/api
   ```
3. Build command: `npm run build` · Publish directory: `dist`
4. Connect your GoDaddy domain via Netlify's custom domain settings

### GoDaddy domain → Netlify
1. Netlify → Domain Management → Add custom domain
2. Copy Netlify's nameservers (e.g. `dns1.p04.nsone.net`)
3. GoDaddy → DNS → Nameservers → Change → Custom → paste Netlify's
4. Wait 10–30 min → Verify in Netlify → Enable HTTPS (free SSL)

---

## Expanding in the future
- **Property detail page** → add `src/pages/PropertyDetail.tsx` + route `/listings/:id`
- **Photo uploads** → add Cloudinary or S3, store URL in Property model
- **Inquiry form** → new `Contact.tsx` component + POST `/api/inquiries`
- **Auth upgrade** → swap password check for JWT in `backend/middleware/auth.js`
- **Search/filter** → add query params to `GET /api/properties`
