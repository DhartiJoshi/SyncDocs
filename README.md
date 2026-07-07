# SyncDocs 🚀

SyncDocs is a real-time collaborative document editing platform that allows multiple users to edit and synchronize documents instantly. It provides a seamless collaborative editing experience using real-time communication between clients and the server.

The project follows a modern full-stack architecture with a React frontend, Node.js backend, and Socket.IO-powered real-time synchronization.

---

## ✨ Features

- 🔄 **Real-Time Collaborative Editing**
  - Multiple users can edit the same document simultaneously.
  - Changes are synchronized instantly across all connected clients.

- 📝 **Rich Text Editing**
  - Provides an interactive document editing experience using Quill Editor.

- ⚡ **Real-Time Communication**
  - Socket.IO enables low-latency bidirectional communication between users and the server.

- 🐳 **Dockerized Application**
  - Frontend and backend services are containerized for consistent development and deployment.

- 🏗️ **Modular Full-Stack Architecture**
  - Separate client and server applications for better scalability and maintainability.

---

# 🏗️ System Architecture

             User
              |
              |
        React Client
              |
              |
         Socket.IO
              |
              |
        Node.js Server


SyncDocs follows a client-server architecture:

1. Users interact with the React-based frontend.
2. User actions are transmitted through Socket.IO in real time.
3. The Node.js server manages communication between connected clients.
4. Docker containers provide an isolated and consistent development environment.

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- Quill Editor

## Backend

- Node.js
- Express.js
- Socket.IO

## Development & Deployment

- Docker
- Docker Compose

---

# 📂 Project Structure
SyncDocs/
│
├── client/ # React frontend application
│
├── server/ # Node.js backend server
│
├── demo/ # Project demonstration assets
│
├── Dockerfile.client # Frontend Docker configuration
│
├── Dockerfile.server # Backend Docker configuration
│
├── docker-compose.dev.yaml # Docker compose configuration
│
└── README.md


---

# ⚙️ Getting Started

## Prerequisites

Make sure you have installed:

- Node.js
- Docker
- Docker Compose
- pnpm

---

## Clone Repository

```bash
git clone https://github.com/DhartiJoshi/SyncDocs.git

cd SyncDocs

🐳 Running with Docker

Start the application:

docker compose -f docker-compose.dev.yaml up

To run containers in detached mode:

docker compose -f docker-compose.dev.yaml up -d

🛑 Stopping the Application

To stop running containers:

docker compose -f docker-compose.dev.yaml down

🔧 Development Setup

Install dependencies inside both client and server directories:

pnpm install

Run the development servers:

pnpm run dev

🔐 Environment Variables

Create environment files according to your local configuration.

Example:

PROJ_SERVER_PORT=8001
PROJ_CLIENT_PORT=5173
PROJ_DEPLOYED_SERVER_URL=http://localhost:8001
PROJ_DEPLOYED_FRONTEND_URL=http://localhost:5173

🚀 Future Improvements
User authentication and authorization
Document storage and persistence
Document sharing permissions
Version history
Cloud deployment
End-to-end encryption
Offline editing support

👩‍💻 Author

Dharti Joshi

GitHub:
https://github.com/DhartiJoshi

