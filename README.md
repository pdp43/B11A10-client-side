# 🌿 GreenLeaf - Plant Care Tracker

**Live Site:** [https://startling-palmier-8bbc3a.netlify.app/](https://startling-palmier-8bbc3a.netlify.app/)

GreenLeaf is a mobile-responsive full-stack web application that helps plant lovers track, manage, and care for their indoor and outdoor plants. With secure authentication and an intuitive interface, users can easily log daily plant tasks like watering, fertilizing, and monitoring plant health.

---

## 🚀 Features

- ✅ **User Authentication:** Secure login/register with email and Google; users can view and manage only their own plants.
- ✅ **Add, Update, Delete Plants:** Authenticated users can manage personal plant entries with full details and media.
- ✅ **Smart Tracking:** Log care details like watering schedule, health status, and receive reminders.
- ✅ **Responsive UI:** Fully mobile, tablet, and desktop friendly with a creative plant-themed interface.
- ✅ **Dark/Light Mode Toggle:** Theme switcher with persistent theme support using localStorage.

---

## 📦 Tech Stack

### 🌱 Frontend:
- React.js
- React Router
- Tailwind CSS + DaisyUI
- React Toastify
- React Tooltip
- React icons
- Date-fns

### 🌿 Backend:
- Node.js + Express
- MongoDB 
- CORS, dotenv

---

## 🔐 Authentication

- Secure login via Email/Password & Google (Firebase Auth)
- Password validation with error feedback
- Redirects to originally requested private routes after login

---

## 🌾 Pages Overview

- **Home Page:** Banner slider, New Plants section, Top Care Tips, Beginner Plants
- **All Plants:** Sortable list with View Details modal/card
- **Add Plant:** Protected form to add detailed plant info
- **My Plants:** Update/Delete functionality for user-specific entries
- **View Details:** Private route with full plant profile
- **Update Page:** Pre-filled form with live feedback
- **Custom 404 Page** and **Loading Spinner**

---

