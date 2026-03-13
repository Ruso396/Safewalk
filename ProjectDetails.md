# SafeWalk – Fullstack SOS & Emergency Contacts App

SafeWalk is a fullstack mobile-focused project that lets a user:

- Register with profile photo
- Log in using JWT authentication
- Manage emergency contacts stored in **MySQL**
- Trigger SOS flows (existing app logic) using those contacts

This repository contains:

- **Backend** – Node.js + Express + MySQL + JWT + Multer (`backend/`)
- **Frontend** – Expo / React Native app using Expo Router + Axios (`frontend/`)

---

## Tech Stack

- **Backend**
  - Node.js, Express.js
  - MySQL (`mysql2/promise`)
  - JWT (`jsonwebtoken`)
  - Password hashing (`bcryptjs`)
  - File upload (`multer`)
  - CORS, dotenv

- **Frontend**
  - React Native (Expo SDK 54)
  - Expo Router
  - Axios (API client)
  - AsyncStorage (token + user storage)w
  - Expo Image Picker (profile photos)

---

## Backend

### Folder Structure (`backend/`)

- `server.js` – Express app bootstrap, middleware, and route mounting
- `config/db.js` – MySQL connection pool configuration
- `controllers/`
  - `authController.js` – register/login logic
  - `contactController.js` – add/list contacts logic
- `models/`
  - `userModel.js` – DB helpers for `users` table
  - `contactModel.js` – DB helpers for `contacts` table
- `routes/`
  - `authRoutes.js` – `/api/auth/*` routes
  - `contactRoutes.js` – `/api/contacts/*` routes
- `middleware/`
  - `authMiddleware.js` – JWT `protect` middleware
  - `errorMiddleware.js` – 404 + global error handler
  - `uploadMiddleware.js` – Multer config for profile photos
- `uploads/` – directory where profile photo files are stored
- `database.sql` – schema for MySQL DB/tables
- `.env.example` – backend environment variables template
- `README.md` – backend-only quick documentation

### Environment Variables (`backend/.env`)

Copy `.env.example` to `.env` and adjust values:

```env
PORT=5000

# MySQL configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=safewalk
hi
# JWT configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

NODE_ENV=development
```

### Database Schema

Defined in `backend/database.sql`:

```sql
CREATE DATABASE IF NOT EXISTS safewalk CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE safewalk;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  mobile VARCHAR(50) NOT NULL,
  password VARCHAR(255) NOT NULL,
  profile_photo VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  contact_number VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_contacts_user FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
```

### Backend Setup

```bash
cd backend
npm install

# create DB + tables
# in MySQL:
mysql -u root -p < database.sql

# configure environment
cp .env.example .env
# then edit .env with your DB credentials + JWT_SECRET

# run server (with nodemon)
npm run dev
# or
npm start
```

The backend will run at:

```text
http://localhost:5000
```

Uploads will be served from:

```text
http://localhost:5000/uploads/<filename>
```

---

## Backend API Documentation

### Conventions

- All responses are JSON with shape:

```json
{
  "success": true,
  "message": "Some message",
  "data": {}
}
```

- On error, `success` is `false`, `message` describes the error, and `data` may be omitted.

### Health Check

- **Endpoint**: `/api/health`  
- **Method**: `GET`  
- **Headers**: none  
- **Request Body**: none  
- **Response Example**:

```json
{
  "success": true,
  "message": "API is running"
}
```

---

### Auth – Register

- **Endpoint**: `/api/auth/register`
- **Method**: `POST`
- **Description**: Create a new user, with optional profile photo.
- **Headers**:
  - `Content-Type: multipart/form-data`
- **Body (multipart/form-data)**:
  - `name` (text, required)
  - `email` (text, required, unique)
  - `mobile` (text, required)
  - `password` (text, required)
  - `profile_photo` (file, optional; jpeg/jpg/png/webp)

**Success Response (201)**:

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "mobile": "1234567890",
    "profile_photo": "/uploads/1739196290000_profile.jpg"
  }
}
```

**Possible Error Responses**:

- Missing fields:

```json
{
  "success": false,
  "message": "name, email, mobile and password are required"
}
```

- Duplicate email:

```json
{
  "success": false,
  "message": "Email already registered"
}
```

- Invalid file type or internal errors are handled by multer / error middleware.

---

### Auth – Login

- **Endpoint**: `/api/auth/login`
- **Method**: `POST`
- **Description**: Authenticate user and return JWT token.
- **Headers**:
  - `Content-Type: application/json`
- **Request Body**:

```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

**Success Response (200)**:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "Jane Doe",
      "email": "jane@example.com",
      "mobile": "1234567890",
      "profile_photo": "/uploads/1739196290000_profile.jpg"
    }
  }
}
```

**Possible Error Responses**:

- Missing fields:

```json
{
  "success": false,
  "message": "email and password are required"
}
```

- Invalid credentials:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### Contacts – Add Contact (Protected)

- **Endpoint**: `/api/contacts/add`
- **Method**: `POST`
- **Description**: Add an emergency contact linked to the authenticated user.
- **Headers**:
  - `Content-Type: application/json`
  - `Authorization: Bearer <JWT_TOKEN>`
- **Request Body**:

```json
{
  "contact_name": "Alice",
  "contact_number": "9876543210"
}
```

**Success Response (201)**:

```json
{
  "success": true,
  "message": "Contact added successfully",
  "data": {
    "id": 5,
    "user_id": 1,
    "contact_name": "Alice",
    "contact_number": "9876543210"
  }
}
```

**Possible Error Responses**:

- Missing fields:

```json
{
  "success": false,
  "message": "contact_name and contact_number are required"
}
```

- Missing/invalid token (from `authMiddleware.protect`):

```json
{
  "success": false,
  "message": "Not authorized, token missing"
}
```

or

```json
{
  "success": false,
  "message": "Not authorized, token invalid"
}
```

---

### Contacts – Get Contacts (Protected)

- **Endpoint**: `/api/contacts`
- **Method**: `GET`
- **Description**: Get all contacts for the authenticated user.
- **Headers**:
  - `Authorization: Bearer <JWT_TOKEN>`
- **Request Body**: none

**Success Response (200)**:

```json
{
  "success": true,
  "message": "Contacts fetched successfully",
  "data": [
    {
      "id": 5,
      "user_id": 1,
      "contact_name": "Alice",
      "contact_number": "9876543210",
      "created_at": "2026-02-10T10:00:00.000Z"
    }
  ]
}
```

**Possible Error Responses**: same as “Add Contact” for JWT failures.

---

## Authentication Flow (End-to-End)

1. **Register**
   - User submits the Register form in the mobile app.
   - Frontend sends `POST /api/auth/register` (multipart/form-data) with profile photo.
   - Backend hashes password via `bcryptjs` and stores user in `users` table, including `profile_photo` path if uploaded.

2. **Login**
   - User logs in via `POST /api/auth/login` with email + password.
   - Backend validates credentials and signs a JWT with payload `{ id: userId }` using `JWT_SECRET`.
   - Frontend stores:
     - `authToken` (JWT) in `AsyncStorage`
     - `authUser` (user object) in `AsyncStorage`

3. **Authenticated Requests**
   - Frontend Axios instance reads `authToken` from `AsyncStorage` and sets `Authorization: Bearer <token>` on every request.
   - Protected backend routes use `authMiddleware.protect` to:
     - Read the `Authorization` header
     - Verify token using `JWT_SECRET`
     - Load user from DB (`userModel.findUserById`)
     - Attach `req.user = { id, email, name }`

4. **Contacts**
   - Adding a contact: `POST /api/contacts/add`
   - Listing contacts: `GET /api/contacts`
   - Both require a valid JWT; contacts are stored with `user_id` foreign key.

5. **Logout**
   - Frontend deletes `authToken` and `authUser` from `AsyncStorage` and sends the user back to the Login screen.

---

## Frontend

### Folder Structure (`frontend/`)

- `app/` – Expo Router entrypoints (screens wired to navigation)
  - `_layout.jsx` – stack navigator (index, login, register, home, add-contact, contacts)
  - `index.jsx` – startup route: redirects to `/home` or `/login` based on token
  - `login.jsx` – renders `screens/Login.js`
  - `register.jsx` – renders `screens/Register.js`
  - `home.jsx` – renders `screens/Home.js`
  - `add-contact.jsx` – renders `screens/AddContact.js`
  - `contacts.jsx` – renders `screens/ContactList.js`
- `screens/`
  - `Login.js` – login UI + API call
  - `Register.js` – register UI + profile photo upload
  - `Home.js` – main screen after login (SOS + contacts + navigation)
  - `AddContact.js` – add backend contact
  - `ContactList.js` – list backend contacts
- `services/api.js` – Axios instance with JWT interceptor
- `components/` – existing SOS & contacts UI components (local SOS logic)
  - `sosScreen.jsx`, `contactsScreen.jsx`, `tabBar.jsx`, `styles.jsx`, etc.
- `android/` – native Android shake-detection service (for SOS)
- `assets/` – images

### Frontend Environment & Base URL

`services/api.js` defines:

```js
const BASE_URL = 'http://localhost:5000/api';
```

For React Native, adjust depending on how you run the app:

- **Android emulator**: `http://10.0.2.2:5000/api`
- **iOS simulator**: `http://localhost:5000/api`
- **Physical device**: `http://<your-computer-LAN-IP>:5000/api`

Update `BASE_URL` accordingly so the mobile app can reach the backend.

### Axios & JWT Integration (`services/api.js`)

- Creates an Axios instance:

```js
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000
});
```

- **Request interceptor**:
  - Reads `authToken` from `AsyncStorage`
  - If present, sets `config.headers.Authorization = "Bearer <token>"`

- **Response interceptor**:
  - Logs errors (status + payload) to console

This means **all** API calls made with `api` automatically include the JWT if available.

### Token Storage & Route Protection

- On successful login:
  - `screens/Login.js` stores:

```js
await AsyncStorage.setItem('authToken', token);
await AsyncStorage.setItem('authUser', JSON.stringify(user));
```

- On app startup (`app/index.jsx`):
  - Reads `authToken` from `AsyncStorage`.
  - If token exists → redirect to `/home`.
  - Else → redirect to `/`.

- On logout (`screens/Home.js`):

```js
await AsyncStorage.removeItem('authToken');
await AsyncStorage.removeItem('authUser');
router.replace('/login');
```

This gives you a simple protected flow without needing extra guard components:

- **App Start** → Login or Home (based on token).
- **Login** → Home.
- **Logout** → Login.

### Screen-Level API Integrations

#### Register Screen (`screens/Register.js`)

- Uses `expo-image-picker` to select a profile image.
- Builds a `FormData` instance:
  - `name`, `email`, `mobile`, `password`
  - optional `profile_photo` file (`uri`, `name`, `type`)
- Sends `POST /auth/register` via Axios:

```js
await api.post('/auth/register', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

- On success, shows alert and navigates to `/login`.

#### Login Screen (`screens/Login.js`)

- Sends `POST /auth/login` with JSON body:

```js
const res = await api.post('/auth/login', { email, password });
const { token, user } = res.data.data || {};
```

- Saves token + user to `AsyncStorage`, then `router.replace('/home')`.

#### Home Screen (`screens/Home.js`)

- Loads user from `AsyncStorage` to display welcome text.
- On mount, calls:

```js
const res = await api.get('/contacts');
```

- Maps backend contacts to the shape used by the existing SOS + contacts UI (`sosScreen` and `contactsScreen` components).
- Shows buttons:
  - **Add Contact (Backend)** → `/add-contact`
  - **View Contacts (Backend)** → `/contacts`

#### Add Contact Screen (`screens/AddContact.js`)

- Submits:

```js
await api.post('/contacts/add', {
  contact_name: contactName.trim(),
  contact_number: contactNumber.trim()
});
```

- Relies on Axios interceptor to attach `Authorization: Bearer <token>`.
- On success, navigates to `/contacts` and shows success alert.

#### Contact List Screen (`screens/ContactList.js`)

- On mount and pull-to-refresh:

```js
const res = await api.get('/contacts');
```

- Renders the list of contacts from backend in a `FlatList`.

---

## Integration Validation & Notes

- **Backend routes** and **frontend Axios calls** are aligned:
  - `POST /api/auth/register` ⇔ `api.post('/auth/register', ...)`
  - `POST /api/auth/login` ⇔ `api.post('/auth/login', ...)`
  - `POST /api/contacts/add` ⇔ `api.post('/contacts/add', ...)`
  - `GET /api/contacts` ⇔ `api.get('/contacts')`
- **JWT protection**:
  - Protected routes (`/api/contacts/*`) use `authMiddleware.protect`.
  - Frontend always sends JWT via Axios interceptor if `authToken` exists.
- **Token lifecycle** is consistent:
  - Stored at login, checked at startup, removed at logout.
- **Error handling**:
  - Backend sends clear `success: false, message: "..."` responses.
  - Frontend surfaces `err.response?.data?.message` where available.

### Suggested Improvements (Optional)

- Add token expiry handling on frontend (e.g. if 401 from backend, force logout).
- Add more field validation on backend (email format, mobile pattern, password strength).
- Paginate or limit contacts if you expect large lists.
- Add refresh of contacts on return from AddContact screen (currently handled via navigation → ContactList reload).

---

## Running the Full Project

1. **Start backend**

```bash
cd backend
npm install        # if not already
npm run dev
```

2. **Configure frontend base URL**

Edit `frontend/services/api.js` and set `BASE_URL` to point to your backend from the device/emulator:

```js
const BASE_URL = 'http://10.0.2.2:5000/api'; // Android emulator example
```

3. **Start frontend**

```bash
cd ../frontend
npm install        # if not already
npx expo start
```

4. **Use the app**

- Register a new user (optionally with profile photo).
- Login to get JWT and enter the Home screen.
- Add contacts via **Add Contact (Backend)**.
- View contacts via **View Contacts (Backend)** and in SOS flows.

Your SafeWalk project is now fully wired: **React Native frontend ↔ Node/Express/MySQL backend** with JWT authentication and contact management.

