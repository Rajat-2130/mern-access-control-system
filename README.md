# MERN Stack Role-Based Authentication

A complete authentication system with **User** and **Admin** roles built with MongoDB, Express, React, and Node.js.

- All users register as `user` by default — no one can self-assign admin
- First admin is seeded automatically from `.env` on server start
- Admin can promote/demote users and delete accounts from the Admin Panel

---

## Project Structure

```
mern-auth-rbac/
├── backend/
│   ├── middleware/auth.js       ← verifyToken + authorizeRole
│   ├── models/User.js           ← Mongoose schema with bcrypt
│   ├── routes/auth.js           ← /register, /login, /me
│   ├── routes/protected.js      ← dashboard, profile, admin routes
│   ├── server.js                ← seeds first admin from .env on startup
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/axios.js          ← Axios instance with JWT interceptor
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   └── pages/
    │       ├── Login.jsx
    │       ├── Register.jsx
    │       ├── Dashboard.jsx
    │       ├── Profile.jsx
    │       ├── AdminPanel.jsx
    │       └── Unauthorized.jsx
    └── package.json
```

---

## Setup & Run

### 1. Backend

```bash
cd backend
npm install

# Copy the env file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-auth-rbac
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRES_IN=1d

# First admin — created automatically on server start
ADMIN_NAME=Super Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

Then start the server:

```bash
npm run dev     # uses nodemon (auto-restart)
# or
npm start       # plain node
```

On first start you will see:

```
✅ MongoDB connected
👑 Admin created: admin@example.com
🚀 Server running on http://localhost:5000
```

Every restart after that:

```
✅ MongoDB connected
✅ Admin already exists, skipping seed.
🚀 Server running on http://localhost:5000
```

Backend runs on **http://localhost:5000**

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**  
The `"proxy": "http://localhost:5000"` in `package.json` forwards all `/api` calls to the backend automatically — no CORS setup needed in development.

---

## How the Admin System Works

**Only one way to become admin** — the first admin is seeded from `.env`. After that, only an existing admin can promote other users via the Admin Panel.

```
Anyone registers  →  always gets role: 'user'
First admin       →  auto-created from .env on server start
Admin promotes    →  via Admin Panel (PATCH /api/admin/users/:id/role)
```

The `role` field in the request body is completely ignored during registration — the server always assigns `'user'`. There is no dropdown or API parameter that can override this.

---

## API Endpoints

### Public
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/auth/register` | Register — always creates a `user` role |
| POST | `/api/auth/login` | Login, returns JWT |

### Protected (any logged-in user)
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/auth/me` | Get current user from token |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/profile` | Own profile |

### Admin only
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/admin` | Admin welcome |
| GET | `/api/admin/users` | List all users |
| PATCH | `/api/admin/users/:id/role` | Promote or demote a user |
| DELETE | `/api/admin/users/:id` | Delete a user |

---

## How Role Protection Works

**Backend** — two middleware functions in `middleware/auth.js`:

1. `verifyToken` — checks the `Authorization: Bearer <token>` header, decodes the JWT, and attaches the full user document to `req.user`
2. `authorizeRole('admin')` — checks `req.user.role` against the allowed list, returns `403` if not permitted

```js
// Admin only
router.get('/admin', verifyToken, authorizeRole('admin'), handler);

// Any logged-in user
router.get('/dashboard', verifyToken, handler);
```

**Frontend** — `ProtectedRoute` component in `components/ProtectedRoute.jsx`:

```jsx
// Any logged-in user — redirects to /login if no token
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

// Admin only — redirects to /unauthorized if role is 'user'
<ProtectedRoute adminOnly>
  <AdminPanel />
</ProtectedRoute>
