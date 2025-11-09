<h1 align="center">👤 User Card Management System</h1>

<p align="center">
  A full-stack <b>CRUD web application</b> built using the <b>MERN stack</b> (MongoDB, Express.js, React.js, Node.js).  
  Manage user data seamlessly — add, view, update, and delete users with a clean, responsive interface.
</p>

---

## 🧰 Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,tailwind,nodejs,express,mongodb,postman,vercel,git,github,vite" />
</p>

---

## 🚀 Features

- 📝 **Add User:** Create and store user information  
- 👀 **View Users:** Display all users in a clean, responsive UI  
- ✏️ **Update User:** Edit user details instantly  
- ❌ **Delete User:** Remove users from the database  
- ⚡ **RESTful API Integration:** Full backend connectivity with Express.js  
- 💾 **MongoDB Database:** Persistent data storage using Mongoose  
- 📱 **Responsive Design:** Built with Tailwind CSS and DaisyUI  

---

## 🧩 Tech Overview

**Frontend (Client):** React.js, Tailwind CSS, DaisyUI, Axios  
**Backend (Server):** Node.js, Express.js, MongoDB, Mongoose  
**Tools & Deployment:** Postman, Render, Vercel, GitHub  

---

## 🏗️ Project Structure
```
client/ → React.js app (frontend)
server/ → Express.js backend API
server/models/ → MongoDB schemas
server/routes/ → API routes
.env → Environment variables
```


---

## ⚙️ Installation & Setup

Follow these steps to run the project locally 👇

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/pranto-bapary/user-card-management-system.git
cd user-card-management-system
```

### 2️⃣ Install Dependencies
```
cd server
npm install

```

### 3️⃣ Configure Environment Variables
Create a .env file in the server folder and add:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4️⃣ Run the Application
Open two terminals — one for the server, one for the client.

### Run the backend (server)
```
cd server
npm start

```

### Run the frontend (client)
```
cd client
npm run dev
```
The app will be live on:
- 👉 Frontend: http://localhost:5173
- 👉 Backend: http://localhost:3000

---

## 🧠 API Endpoints
```
| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| GET    | /api/users     | Fetch all users  |
| POST   | /api/users     | Add a new user   |
| PUT    | /api/users/:id | Update user info |
| DELETE | /api/users/:id | Delete a user    |

```
---

## 🖼️ Screenshots

### 🏠 Dashboard
![Dashboard Screenshot](./client/public/screenshots/main-min.png)

### ➕ Add User
![Add User Screenshot](./client//public/screenshots/add_user_view-min.png)

### ✏️ Update User
![Update User Screenshot](./client//public/screenshots/update_user-min.png)
![User Updated Screenshot](./client//public/screenshots/new_user_view-min.png)

### ❌ Delete User
![Delete User Screenshot](./client/public/screenshots/delete_user_view-min.png)

### ❌ Mobile Responsive
![Dashboard Screenshot](./client/public/screenshots/mobile_responsive-min.png)
---
## ✨ Key Learnings

- Built a complete CRUD system following MVC architecture

- Strengthened skills in API development and integration

- Learned deployment pipelines using Vercel (frontend) and Render (backend)

- Improved understanding of React state management and full-stack workflow
---
## 💬 Author

- 👨‍💻 Pranto Bapary
- 📍 Dhaka, Bangladesh
- 📧 pranto.bapary01@gmail.com
---