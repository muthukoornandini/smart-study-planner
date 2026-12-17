# StudyFlow – Smart Study Planner

<p align="center">
  A smart and user-friendly study planning application designed to help students organize their study schedules, manage tasks, and track their daily academic progress.
</p>

<p align="center">
  <a href="https://smart-study-planner-nt27.netlify.app/">
    <strong>🚀 Visit Live Website</strong>
  </a>
</p>

---

## 📌 Project Overview

StudyFlow is a full-stack web application that helps students manage their study activities efficiently. It allows users to create personalized study schedules, organize subjects and topics, set reminders, and monitor their learning progress through a dashboard.

The application provides a simple and organized platform to improve study planning and time management.

## ✨ Key Features

- **User Authentication:** Secure user registration and login.
- **Personalized Dashboard:** View study sessions and daily progress.
- **Study Session Management:** Add, edit, complete, and delete study sessions.
- **Subject and Topic Organization:** Organize learning activities by subject and topic.
- **Study Scheduling:** Set study dates, durations, and reminder times.
- **AM/PM Time Format:** Select reminder times using AM/PM.
- **Progress Tracking:** Monitor completed sessions and total study time.
- **Session Status:** Track pending and completed sessions.
- **In-App Reminders:** View reminders while using the application.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Vite | Frontend development and build |

## 🏗️ Project Architecture

```text
smart-study-planner/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── api.js
│       └── ...
│
├── server/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/muthukoornandini/smart-study-planner.git
```

### 2. Navigate to the Project

```bash
cd smart-study-planner
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the Backend

```bash
npm run dev
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend API URL

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### 8. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## 🎯 Project Objectives

- Help students plan their daily study activities.
- Improve time management and study organization.
- Provide an easy way to manage study sessions.
- Track academic preparation and completed study hours.
- Encourage consistent study habits through progress monitoring.

## 🔮 Future Enhancements

- Email and push notifications.
- Calendar integration.
- Weekly and monthly analytics.
- Study performance charts.
- AI-based personalized study recommendations.

## 👩‍💻 Developer

**Muthukoornandini**

B.Tech – Artificial Intelligence and Data Science

GitHub: [muthukoornandini](https://github.com/muthukoornandini)

---

<p align="center">
  <strong>StudyFlow – Plan Better. Study Smarter. Achieve More.</strong>
</p>
