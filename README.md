# Blog Management System – BlogPro

A full-stack Blog Management System built using **Node.js, Express.js, PostgreSQL and EJS**. BlogPro allows users to create, manage, edit, delete and explore blog articles through a clean and responsive interface.

## 🚀 Features

- User Registration and Login
- Session-Based Authentication
- Create New Blog Posts
- View All Published Posts
- Edit Existing Blog Posts
- Delete Blog Posts
- Search Blog Articles
- Category-Based Filtering
- Featured Image Upload
- Individual Blog Details Page
- PostgreSQL Database Integration
- Responsive User Interface
- Secure HTTP Headers using Helmet
- PostgreSQL Session Storage

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- EJS Templates
- Font Awesome

**Backend**
- Node.js
- Express.js
- Express Session
- Multer
- Helmet

**Database**
- PostgreSQL
- node-postgres (pg)

**Deployment**
- Render
- GitHub

## 📂 Project Structure

```text
Blog-Management-System/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
│       ├── auth.js
│       └── main.js
│
├── views/
│   ├── layouts/
│   ├── partials/
│   └── pages/
│
├── uploads/
│
├── app.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Blog-Management-System
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=4000
NODE_ENV=development
SESSION_SECRET=your_secure_random_secret
DATABASE_URL=your_postgresql_connection_string
```

Configure the database variables according to your PostgreSQL connection setup.

### 5. Start the application

Use the start command configured in your `package.json`.

For example:

```bash
npm start
```

Open your browser:

```text
http://localhost:4000
```

## 🗄️ Database

This application uses PostgreSQL to store:

- User information
- Blog post details
- Categories and article information
- User sessions

## 🌐 Live Demo

https://blog-management-system-7u34.onrender.com

## 👨‍💻 Developer

**Sudharshan H S**

Computer Science Engineering | Full Stack Developer

**Technologies:** JavaScript | Node.js | Express.js | PostgreSQL | HTML | CSS

---

⭐ If you find this project useful, consider giving it a star!