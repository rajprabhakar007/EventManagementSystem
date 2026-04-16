# 🎉 Event Management System
🚀 **Live Demo:** https://eventmanagementsystem-rajprabhakar.onrender.com

A full-stack Event Management System where users can explore and book events, while organizers can create and manage events with image uploads.

---

## 📖 Table of Contents
- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## 🧠 About

This project is a full-stack event management platform built using the MERN stack.  
It allows users to discover and book events, while organizers can create and manage events.

The system also supports image uploads via Cloudinary and ensures secure authentication using JWT.

---

## ✨ Features

- 🔐 User Authentication (JWT-based)
- 👥 Role-based access (User / Organizer)
- 📅 Create and manage events
- 🖼️ Upload event images (Cloudinary)
- 🎟️ Book event slots
- ❌ Prevent duplicate bookings
- ✅ Show "Registered" status after booking
- 📊 User & Organizer dashboards

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer
- Cloudinary

---

## 📁 Project Structure

```bash
EVENTMANAGEMENTSYSTEM/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── app_layout.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── index.html
│   └── package.json
