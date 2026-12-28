# 🌍 Wanderlust — Full-Stack Airbnb

![Node.js](https://img.shields.io/badge/Node.js-Express.js-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/Templating-EJS-B4CA65?style=flat-square)
![Status](https://img.shields.io/badge/Status-Work%20in%20Progress-yellow?style=flat-square)

**Wanderlust** is a full-stack vacation rental web application inspired by **Airbnb**, built with **Node.js, Express.js, MongoDB, and EJS** following the **MVC (Model-View-Controller)** architecture.

This project was developed as a guided class project while learning full-stack web development (MERN stack) to gain hands-on experience with RESTful routing, database modeling, server-side rendering, middleware, validation, and cloud media storage.

> **🚧 Deployment Status:** This application is currently not hosted as a few features and final refinements are still in progress. A live demo link will be added once deployed.

---

## ✨ Key Features

- **Listings Management:** Browse, view, create, edit, and delete property listings with structured data and images.
- **MVC Architecture:** Clean separation of concerns across `models/`, `views/`, `controllers/`, and `routes/`.
- **Data Validation & Error Handling:** Server-side request validation via `schema.js` and centralized error utilities inside `utils/`.
- **Cloud Image Storage:** Configured cloud upload support (`cloudConfig.js`) for handling property images.
- **Middleware Pipeline:** Custom Express middleware (`middleware.js`) for request handling and route protection.
- **Database Seeding:** Pre-configured initialization scripts inside `init/` to quickly populate sample listings for local testing.
- **Dynamic Server-Side UI:** Built with EJS templates and custom CSS for responsive layout rendering.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Templating Engine** | EJS |
| **Styling & Client** | CSS (21.8%), JavaScript (52.8%), EJS (25.4%) |
| **Validation** | Schema Validation (`schema.js`) |
| **Cloud Storage** | Cloud Configuration (`cloudConfig.js`) |

---

## 📁 Project Structure

```text
Wanderlust/
├── controllers/      # Business logic & route handlers
├── init/             # Sample seed data & database initialization scripts
├── models/           # Mongoose schemas and database models
├── public/           # Static assets (CSS stylesheets, client-side JS, images)
├── routes/           # Express route definitions
├── utils/            # Helper functions & custom error-handling utilities
├── views/            # EJS templates, partials, and page layouts
├── .gitignore        # Files excluded from version control
├── app.js            # Main Express server entry point
├── cloudConfig.js    # Cloud storage & media upload configuration
├── middleware.js     # Custom Express middleware functions
├── schema.js         # Server-side data validation schemas
└── package.json      # Project metadata, dependencies, and scripts
