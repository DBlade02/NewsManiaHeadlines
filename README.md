📰 NewsMania Headlines

NewsMania Headlines is a full-stack news web application where users can:
- Register & login
- View latest news
- Vote in polls
- Manage profile
- Stay updated with headlines

This project contains a frontend (HTML/CSS/JS) and backend (Node.js + Express + MongoDB).

---

🚀 Features

- User Authentication (Login/Register)
- News Headlines Display
- User Profile Page
- Poll Voting System
- Protected Routes
- Backend API with Express
- MongoDB Database Connection

---

🏗️ Project Structure

```
NewsManiaHeadlines/
│
├── frontend files
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── auth.html
│   ├── auth.js
│   ├── profile.html
│   ├── profile.js
│   ├── poll.html
│   ├── newsPoll.js
│   ├── config.js
│   └── assets (images/css)
│
├── backend/
│   ├── server.js
│   ├── database.js
│   ├── package.json
│   └── node_modules
│
└── README.md
```

---

🖥️ Technologies Used

Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

Backend
- Node.js
- Express.js
- MongoDB
- CORS
- Nodemon

---

⚙️ Installation & Setup

🔹 1. Clone Repository
```bash
git clone https://github.com/yourusername/newsmania.git
cd newsmania
```

---

🔹 2. Install Backend Dependencies
Go inside backend folder:

```bash
cd backend
npm install
```

---

🔹 3. Start Backend Server

```bash
npm start
```

Server will run on:
```
http://localhost:5000
```

---

🔹 4. Run Frontend

Simply open:

```
index.html
```

in browser  
OR use Live Server extension in VS Code.

---

# 🔐 Authentication Flow

1. User registers
2. Data stored in MongoDB
3. User logs in
4. Token/session stored
5. Access protected pages

---

📡 API Endpoints

Auth
- POST /register
- POST /login

Profile
- GET /profile
- UPDATE /profile

Poll
- GET /poll
- POST /vote

---

🗄️ Database

MongoDB connection handled in:

```
backend/database.js
```

Make sure MongoDB is running locally.

Example connection string:
```
mongodb://127.0.0.1:27017/newsmania
```

---

🧪 How to Test

1. Start backend
2. Open index.html
3. Register new user
4. Login
5. View news
6. Vote in poll
7. Check profile page

---

🛠️ Future Improvements

- JWT authentication
- Admin panel
- News API integration
- Deployment (Render/Netlify)
- Image upload
- Comments system

---

👨‍💻 Author

Aditya Mogre  
B.Tech CSE  
Full Stack Developer

---

📌 Notes

- Do not upload node_modules to GitHub  
- Use `.gitignore`
- Backend must run before frontend login works

---

🎯 Project Purpose

This project is built for:
- Learning Full Stack Development
- College project
- Portfolio showcase
- Interview demonstration
