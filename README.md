# Wanderlust — Airbnb Clone

Wanderlust is a full-stack web application inspired by Airbnb, built using **Node.js, Express.js, MongoDB, and EJS** following the **MVC architecture**. I built this project while learning full-stack web development (MERN stack) as a guided class project to understand routing, database modeling, middleware, authentication, and cloud storage integration.

> **Status:** Work in Progress (Not yet deployed — deployment coming soon after completing remaining features.)

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Templating Engine:** EJS
- **Styling:** CSS (JavaScript: 52.8%, EJS: 25.4%, CSS: 21.8%)
- **Validation & Cloud:** Schema validation (`schema.js`), Cloud image configuration (`cloudConfig.js`)

---

## Project Structure

```text
Wanderlust/
├── controllers/      # Route handler logic
├── init/             # Sample/initial database seed data
├── models/           # Mongoose schemas and models
├── public/           # Static assets (CSS, client-side JS, images)
├── routes/           # Express route definitions
├── utils/            # Helper utilities and error handlers
├── views/            # EJS templates and layouts
├── app.js            # Main server entry point
├── cloudConfig.js    # Cloud storage configuration
├── middleware.js     # Custom Express middleware
├── schema.js         # Request/data validation schemas
└── package.json      # Dependencies and scripts
