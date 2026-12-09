# 📈 TradeSphere

### MERN Stack Paper-Trading Application

A full-stack paper-trading application with signup/login, JWT authentication, refresh-token rotation, password hashing, and password reset support.

🌐 [Live Demo](https://trade-sphere-jet.vercel.app/) | 💻 [GitHub Repository](https://github.com/Dipalijaiswal/TradeSphere) | 👩‍💻 [LinkedIn](https://www.linkedin.com/in/dipali04/)

---

## ✨ Key Features

- User Signup and Login
- JWT Authentication
- Refresh-Token Rotation
- Password Hashing
- Password Reset Support
- Frontend and Backend Integration
- Docker Containerization
- Cloud Deployment

## 🛠️ Technology Stack

- **Frontend:** React.js, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT, bcrypt
- **Containerization:** Docker, Docker Compose
- **Deployment:** Vercel, Render
- **Version Control:** Git, GitHub

---

## ⚙️ Local Development

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### Setup

**1. Clone the repository**

```bash
git clone https://github.com/Dipalijaiswal/TradeSphere.git
cd TradeSphere
```

**2. Configure Backend**

Copy `backend/.env.example` to `backend/.env` and configure MongoDB and JWT values.

**3. Configure Frontend**

Copy `frontend/.env.example` to `frontend/.env.local`.

**4. Install and run Backend**

```bash
cd backend
npm install
npm run dev
```

**5. Install and run Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm start
```

---

## 🐳 Docker Deployment

TradeSphere supports containerization using Docker and Docker Compose.

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

### Run with Docker

Copy `backend/.env.example` to `backend/.env` and configure the required environment variables.

Build and start the containers:

```powershell
docker compose up --build
```

### Docker Containers

| Container | Service | Port Mapping |
|---|---|---|
| tradesphere-frontend | Frontend | 3000:80 |
| tradesphere-backend | Backend | 3002:3002 |

### Access the Application

- Frontend: http://localhost:3000
- Backend: http://localhost:3002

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

## ☁️ Deployment

TradeSphere uses the following deployment platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB |

### Backend – Render

- Deploy `backend/` as a Node.js web service.
- Use the existing `render.yaml` configuration.
- Configure the following environment variables:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
FRONTEND_URL=your_vercel_frontend_origin
```

### Frontend – Vercel

- Deploy `frontend/` to Vercel.
- Set the API URL:

```env
REACT_APP_API_URL=your_render_api_url
```

---

## 🌐 Project Links

- **Live Application:** https://trade-sphere-jet.vercel.app/
- **GitHub Repository:** https://github.com/Dipalijaiswal/TradeSphere
- **Docker:** https://www.docker.com/
- **LinkedIn:** https://www.linkedin.com/in/dipali04/

---

## 👩‍💻 Author

**Dipali Jaiswal**

MCA Candidate | Aspiring Full Stack Developer

Interested in full-stack development, problem-solving, and building practical web applications.

---

<p align="center">
  <b>Built with ❤️ by Dipali Jaiswal</b>
</p>

<p align="center">
  🚀 Learn • Build • Innovate
</p>
