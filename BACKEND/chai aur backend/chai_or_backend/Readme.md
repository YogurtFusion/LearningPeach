# Chai aur Backend 🚀

A backend learning repository built from scratch with **Node.js, Express, and MongoDB**, following the **Chai aur Code** backend engineering series. 

Coming from a frontend background (React, Next.js, REST API consumption), this project is my hands-on space to learn how production-grade backends are architected, structured, and scaled under the hood.

---

## 🎯 Why This Repo Exists
* **Primary Goal:** Build strong backend fundamentals by translating UI/product requirements into real data models, REST APIs, authentication flows, and database logic.
* **Learning Approach:** Focusing on industry-standard project organization, clean Git workflows, and modular architecture right from day one.

---

## 🧠 Concepts & Setup Covered So Far
* **Data-First Backend Planning:** Analyzing UI specifications to map out core entities and data models (users, videos, watch history, tokens) before writing code.
* **Repository & Node Initialization:** Setting up a Node.js project (`npm init`), configuring ES Modules, and managing version control on GitHub (`main` branch).
* **Environment Management:** Isolating secrets in `.env` (excluded via `.gitignore`) while maintaining a `.env.sample` template for reference.
* **Modular `src/` Architecture:** Separating concerns across controllers, database connections, middlewares, models, routes, and utilities.
* **Developer Tooling:** Automating local server reloads with `nodemon` and enforcing consistent code formatting across files with `prettier`.

---

## 📁 Project Structure
```text
chai-aur-backend/
├── public/
│   └── temp/              # Temporary local storage (e.g., before cloud uploads)
├── src/
│   ├── controllers/       # Request handling and core business logic
│   ├── db/                # Database connection setup
│   ├── middlewares/       # Request interceptors (auth, validation, etc.)
│   ├── models/            # Mongoose data schemas and models
│   ├── routes/            # Modular API route definitions
│   ├── utils/             # Reusable helpers (API responses, async handlers, file uploads)
│   ├── app.js             # Express app configuration & middleware setup
│   ├── constants.js       # Project-wide constants (e.g., database name)
│   └── index.js           # Application entry point
├── .env                   # Environment variables (ignored by Git)
├── .env.sample            # Sample environment variable keys
├── .gitignore             # Files and folders excluded from Git
├── .prettierrc            # Prettier formatting rules
├── .prettierignore        # Files excluded from Prettier formatting
├── package.json           # Project metadata, scripts, and dependencies
└── README.md              # Project documentation & learning notes
```

---

## 🛠️ Tech Stack & Tooling
* **Runtime & Language:** Node.js, JavaScript (ES6+ Modules)
* **Dev & Formatting Tools:** Nodemon, Prettier
* **Version Control:** Git & GitHub
* **Planned Stack (Upcoming Modules):** Express.js, MongoDB, Mongoose, JWT, Multer, Cloudinary

---

## 🚀 Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/YogurtFusion/chai-aur-backend.git
cd chai-aur-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Copy `.env.sample` to `.env` and fill in the required keys as new modules are added:
```bash
cp .env.sample .env
```

### 4. Start the development server
```bash
npm run dev
```

---

## 📈 Learning Roadmap & Progress
- [x] **Module 1:** Professional folder structure, Git setup, `.env.sample`, Nodemon, and Prettier configuration.
- [ ] **Module 2:** MongoDB & Mongoose database connection + Express server setup.
- [ ] **Module 3:** Custom API response/error classes & async wrapper utilities.
- [ ] **Module 4:** User & Video schemas, password hashing, and JWT authentication.
- [ ] **Module 5:** File uploads (Multer + Cloudinary) and core video platform endpoints.

---

## 👤 Author & Acknowledgments
* **Aniket Kumar** — [GitHub (@YogurtFusion)](https://github.com/YogurtFusion)
* Guided by **Hitesh Choudhary**'s backend series on [Chai aur Code](https://www.youtube.com/@chaiaurcode).