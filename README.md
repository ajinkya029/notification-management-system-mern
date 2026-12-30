# 🔔 Notification Management System

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-8-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

A full-stack notification center built with the **MERN** stack. Users sign up, sign in, and manage their own notifications: filter by read status or type, mark them as read, delete them, and create new ones. The UI is styled with a modern gradient theme and smooth animations.

---

## 📸 Screenshots

### Login

<p align="center">
  <img src="./screenshots/login.png" alt="Login page" width="100%" />
</p>

### Register

<p align="center">
  <img src="./screenshots/register.png" alt="Register page" width="100%" />
</p>

### Dashboard

<p align="center">
  <img src="./screenshots/dashboard.png" alt="Dashboard with notifications" width="100%" />
</p>

### Create Notification

<p align="center">
  <img src="./screenshots/create-notification.png" alt="Create notification form" width="100%" />
</p>

---

## ✨ Features

- **Authentication**: Register and log in with JWT. Passwords are hashed with bcrypt, and sessions last 7 days.
- **Private notifications**: Each user only sees and manages their own notifications.
- **Filtering**: Filter by All, Unread, or Read, and by type (info, success, warning, error).
- **Actions**: Mark one notification as read, mark all as read, or delete a notification.
- **Create notifications**: Add a title, message, and type from the dashboard.
- **Live stats**: Total, unread, and read counters.
- **Seed script**: Populates the database with demo users and notifications.
- **Responsive UI**: Works on desktop and mobile.

---

## 🛠 Tech Stack

| Layer    | Technologies                                             |
| -------- | -------------------------------------------------------- |
| Frontend | React 18, Vite, React Router v6, Context API, custom CSS |
| Backend  | Node.js, Express 4, JSON Web Tokens, bcryptjs, CORS      |
| Database | MongoDB, Mongoose ODM                                    |
| Tooling  | ESLint-ready, npm scripts, dotenv                        |

---

## 📁 Project Structure

```
notification-management-system-mern/
├── client/                     # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js          # Dev server + /api proxy
│   └── src/
│       ├── api.js              # Fetch wrapper with auth header
│       ├── App.jsx             # Routes and protected pages
│       ├── main.jsx
│       ├── styles.css
│       ├── context/
│       │   └── AuthContext.jsx # Auth state and actions
│       └── pages/
│           ├── AuthPage.jsx    # Login and register
│           └── Dashboard.jsx   # Notification center
└── server/                     # Express API
    ├── .env.example
    └── src/
        ├── index.js            # App entry point
        ├── seed.js             # Demo data seeder
        ├── config/
        │   └── db.js           # MongoDB connection
        ├── middleware/
        │   └── auth.js         # JWT verification
        ├── models/
        │   ├── User.js
        │   └── Notification.js
        └── routes/
            ├── auth.js
            └── notifications.js
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a MongoDB Atlas connection string

### 1. Configure the server

```bash
cd server
cp .env.example .env
```

Edit `.env` if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notification_system
JWT_SECRET=replace-with-a-long-random-string
CLIENT_URL=http://localhost:5173
```

### 2. Install and seed the database

```bash
npm install
npm run seed
```

### 3. Start the API

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 4. Start the client

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Demo accounts

| Role  | Email             | Password    |
| ----- | ----------------- | ----------- |
| Admin | admin@example.com | password123 |
| User  | jane@example.com  | password123 |

---

## 📡 API Reference

All notification routes require an `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| POST   | `/api/auth/register` | Create an account        |
| POST   | `/api/auth/login`    | Log in and receive a JWT |
| GET    | `/api/auth/me`       | Get the current user     |

### Notifications

| Method | Endpoint                      | Description                                    |
| ------ | ----------------------------- | ---------------------------------------------- |
| GET    | `/api/notifications`          | List notifications (`?read=true\|false&type=`) |
| POST   | `/api/notifications`          | Create a notification                          |
| PATCH  | `/api/notifications/read-all` | Mark all notifications as read                 |
| PATCH  | `/api/notifications/:id/read` | Mark one notification as read                  |
| DELETE | `/api/notifications/:id`      | Delete a notification                          |

### Health

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| GET    | `/api/health` | Server status check |

---

## 🧪 Scripts

| Location | Command           | Description                       |
| -------- | ----------------- | --------------------------------- |
| server   | `npm run dev`     | Start the API with auto-reload    |
| server   | `npm start`       | Start the API in production mode  |
| server   | `npm run seed`    | Reset and seed demo data          |
| client   | `npm run dev`     | Start the Vite dev server         |
| client   | `npm run build`   | Build the frontend for production |
| client   | `npm run preview` | Preview the production build      |

---

## 🌐 Deployment Notes

- Set `MONGO_URI` to your MongoDB Atlas connection string.
- Use a strong, random `JWT_SECRET`.
- Set `CLIENT_URL` to your deployed frontend origin so CORS allows it.
- Run `npm run build` in `client/` and serve the `dist/` folder, or host the frontend separately and point API calls to your server URL.

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a pull request.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

---

⭐ If you find this project useful, consider giving it a star!
