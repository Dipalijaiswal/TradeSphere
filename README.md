



# 📈 TradeSphere

### MERN Stack Paper-Trading Application

A full-stack paper-trading application with signup/login, JWT authentication, refresh-token rotation, password hashing, and password reset support.

[🌐 Live Demo](https://trade-sphere-jet.vercel.app/)

[💻 GitHub Repository](https://github.com/Dipalijaiswal/TradeSphere)

---

## 📌 Table of Contents

- [Introduction](#introduction)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Local Development](#local-development)
- [Docker Deployment](#docker-deployment)
- [Deployment](#deployment)
- [Project Links](#project-links)
- [Author](#author)

---

## Introduction

TradeSphere is a MERN stack paper-trading application designed to provide users with a platform to explore stock trading functionality without using real money.

The application includes user authentication, secure password handling, frontend and backend integration, and containerized deployment.

---

## Key Features

- User Signup and Login
- JWT Authentication
- Refresh-Token Rotation
- Password Hashing
- Password Reset Support
- Frontend and Backend Integration
- Docker Containerization
- Cloud Deployment

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js, JavaScript, HTML, CSS | Frontend |
| Node.js, Express.js | Backend |
| MongoDB | Database |
| JWT, bcrypt | Authentication and password security |
| Docker, Docker Compose | Containerization |
| Vercel, Render | Deployment |
| Git, GitHub | Version Control |

---

## Local Development

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### Setup

**Step 1: Clone the Repository**

```bash
git clone https://github.com/Dipalijaiswal/TradeSphere.git
cd TradeSphere
```

**Step 2: Configure Backend**

Copy `backend/.env.example` to `backend/.env` and configure MongoDB and JWT values.

**Step 3: Configure Frontend**

Copy `frontend/.env.example` to `frontend/.env.local`.

**Step 4: Install and Run Backend**

```bash
cd backend
npm install
npm run dev
```

**Step 5: Install and Run Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm start
```

---

## Docker Deployment

TradeSphere supports containerization using Docker and Docker Compose.

### Prerequisites

- Docker Desktop
- [Docker Compose Documentation](https://docs.docker.com/compose/)

### Run with Docker

Copy `backend/.env.example` to `backend/.env` and configure the required environment variables.

Build and start the containers:

```bash
docker compose up --build
```

### Docker Containers

| Container | Service | Port Mapping |
|---|---|---|
| `tradesphere-frontend` | [Frontend](http://localhost:3000) | `3000:80` |
| `tradesphere-backend` | [Backend](http://localhost:3002) | `3002:3002` |

### Access the Application

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend:** [http://localhost:3002](http://localhost:3002)

### Useful Docker Commands

```bash
# View running containers
docker ps

# View container logs
docker compose logs

# Stop containers
docker compose down

# Rebuild and restart
docker compose up --build
```

### Docker Resources

- [Docker Official Website](https://www.docker.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Docker Hub](https://hub.docker.com/)
- [Docker Compose Guide](https://docs.docker.com/compose/)

---

## Deployment

TradeSphere uses the following deployment platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB |

### Backend – Render

1. Deploy `backend/` as a Node.js web service.
2. Use the existing `render.yaml` configuration.
3. Configure the following environment variables:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
FRONTEND_URL=your_vercel_frontend_origin
```

### Frontend – Vercel

1. Deploy `frontend/` to Vercel.
2. Set the API URL:

```env
REACT_APP_API_URL=your_render_api_url
```

---

## Project Links

| Resource | Link |
|---|---|
| Live Application | [TradeSphere](https://trade-sphere-jet.vercel.app/) |
| GitHub Repository | [TradeSphere Source Code](https://github.com/Dipalijaiswal/TradeSphere) |
| Docker | [Official Website](https://www.docker.com/) |
| LinkedIn | [Dipali Jaiswal](https://www.linkedin.com/in/dipali04/) |
| Local Frontend | [Open Frontend](http://localhost:3000) |
| Local Backend | [Open Backend](http://localhost:3002) |

---

## Author

**Dipali Jaiswal**

MCA Candidate | Aspiring Full Stack Developer

Interested in full-stack development, problem-solving, and building practical web applications.


- ## 🤝 Connect With Me

- 💼 [LinkedIn](https://www.linkedin.com/in/dipali04/)
- 🐙 [GitHub](https://github.com/Dipalijaiswal)
- 💻 [LeetCode](https://leetcode.com/u/dipalijaiswal098/)
- 🟢 [GeeksforGeeks](https://www.geeksforgeeks.org/profile/dipalijaij870?tab=activity)


---

**Built with ❤️ by Dipali Jaiswal**

🚀 Learn • Build • Innovate

