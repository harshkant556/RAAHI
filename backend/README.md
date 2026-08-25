# RAAHI — Intelligent Railway Journey Discovery & Booking Platform (Backend)

## 📌 Overview
RAAHI is an intelligent railway journey discovery and booking platform built for hackathons. This repository contains the backend REST API service built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **Mongoose**.

---

## 🏛️ Architectural Principles
- **Modular Monolith**: Clean separation of concerns across controllers, services, models, routes, and middlewares within a single robust backend service.
- **RESTful APIs**: All client interactions happen exclusively via standard HTTP REST endpoints.
- **Direct Database Isolation**: The database (MongoDB) is never exposed directly to the frontend or external clients.
- **Transactional Integrity**: Core operational and transactional states are strictly managed by database models and services (AI is used purely for natural-language understanding/explanations and never controls transactional truth).
- **Synthetic/Mock Data**: All railway stations, routes, and schedule datasets are maintained via mock seed data without reliance on external live or IRCTC APIs.
- **No Overengineering**: No microservices, Redis, Kafka, RabbitMQ, GraphQL, or Kubernetes.

---

## 📁 Directory Structure

```
backend/
├── src/
│   ├── config/        # Environment and database configuration
│   ├── controllers/   # Request orchestration and HTTP response handling
│   ├── middleware/    # Custom middlewares (auth, error handling, logging, validation)
│   ├── models/        # Mongoose data models and schemas
│   ├── routes/        # Express router route definitions
│   ├── services/      # Core business logic and database interactions
│   ├── validators/    # Request payload validation schemas
│   └── utils/         # Helper functions, constants, and utilities
│
├── scripts/           # Synthetic data generation and database seed scripts
├── tests/             # API endpoint and unit/integration tests
├── docs/              # API documentation and architectural specifications
├── .env               # Local environment variables
├── .env.example       # Example environment variables template
├── .gitignore         # Git ignore rules for backend
├── package.json       # Project dependencies and npm scripts
└── README.md          # Backend documentation
```

---

## ⚙️ Environment Variables
Refer to `.env.example` to set up your `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/raahi_db
CLIENT_URL=http://localhost:3000
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Run Production Server
```bash
npm start
```
