# DevSecOps Project

A full-stack web application built with modern technologies, featuring a React frontend and Node.js/TypeScript backend. The project emphasizes robust DevSecOps practices, including automated CI/CD pipelines, security scanning, containerization with Docker, infrastructure provisioning via Ansible, and monitoring.

## 🚀 Project Overview

Lahbazi is a dynamic web platform (potentially for real estate or social networking, based on features like posts, chats, profiles, and claims). It includes user authentication, real-time messaging, notifications, and admin dashboards. The architecture separates frontend and backend for scalability, with DevSecOps integrated to ensure secure, reliable deployments.

Key Features:
- **Frontend**: Responsive UI with React, TypeScript, Tailwind CSS, and components for authentication, chat, posts, and user management.
- **Backend**: RESTful API with Node.js, Express, TypeScript, MongoDB integration, authentication (JWT, OAuth), and controllers for core functionalities.
- **DevSecOps Integration**: End-to-end pipeline for code quality, vulnerability scanning, automated testing, building, and deployment.

## 🛠️ Tech Stack

### Frontend
- React + TypeScript
- Tailwind CSS
- Vite (inferred from setup)
- Docker for containerization

### Backend
- Node.js + Express + TypeScript
- MongoDB (with Mongoose models)
- Nodemailer for emails
- Multer for file uploads
- Pusher for real-time features

### DevSecOps Tools
- **CI/CD**: GitHub Actions (pipelines for frontend/backend)
- **Code Quality & Security**: SonarQube, OWASP Dependency-Check
- **Container Security**: Trivy (vulnerability scanning)
- **Runtime Security**: Nikto (web scanner), Lynis (system audit)
- **Infrastructure**: Docker, Docker Compose, Nginx (reverse proxy)
- **Provisioning**: Ansible (roles for MongoDB, Nginx, Certbot/SSL, Monitoring)
- **Monitoring**: Prometheus + Grafana
- **Testing**: Unit tests (Jest), Stress tests (custom scripts)
- **Other**: SonarCloud integration, Docker Hub for image registry

## 🔒 DevSecOps Pipeline

The project implements a secure CI/CD pipeline using GitHub Actions, triggered on pushes to the `DevSecOps-Dali` branch. The pipeline enforces "shift-left" security by integrating scans early and gating deployments on failures. Focus is on verifiable DevOps practices for company review.

### Pipeline Stages (Frontend Example - Similar for Backend)

1. **Unit Tests & Setup**:
   - Checkout code from `DevSecOps-Dali` branch.
   - Install dependencies (`npm install`).
   - Run unit tests (Jest/Vitest).

2. **Static Code Analysis (SonarQube)**:
   - Scan for code quality, bugs, vulnerabilities, and coverage.
   - Uses `sonar-project.properties` for configuration.
   - Gate: Fails build on critical issues.

3. **Dependency & Image Security**:
   - **OWASP Dependency-Check**: Scans for vulnerable dependencies in `package.json`. Generates HTML reports uploaded as artifacts.
   - **Trivy**: Builds Docker image and scans for OS/package vulnerabilities. Configured for CRITICAL/HIGH severity (non-failing for demo).

4. **Runtime Security Scans**:
   - **Nikto**: Starts local frontend app (`npm start`) and scans for web vulnerabilities (e.g., misconfigurations). Reports saved and uploaded.
   - **Lynis**: SSH to VPS for system-level security audit (audits kernel, services, etc.). Report downloaded and artifacted.

5. **Build & Push**:
   - Build Docker image (`docker build -t <image-name>`).
   - Login to Docker Hub using secrets.
   - Push image to registry (`docker push`).

6. **Deploy to Production**:
   - SSH to VPS (using secrets for auth).
   - Stop/remove old container, pull new image, run with Docker (`docker run -d -p 3000:80`).
   - Uses `.env.prod` for production config.
   - Restart policy: Always.

### Backend Pipeline
- Mirrors frontend: Tests, SonarQube, OWASP, Trivy, Nikto (on backend port), Lynis, build/push/deploy (e.g., to port 5000).

### Security Highlights
- **Secrets Management**: GitHub Secrets for Docker Hub, Sonar Token, VPS credentials (never committed).
- **Branch Protection**: Pipelines run on specific branch; merge only after passing gates.
- **Compliance**: Integrates SAST (SonarQube), SCA (OWASP), Container SCA (Trivy), DAST (Nikto), and system hardening (Lynis).
- **VPS Deployment**: Automated zero-downtime updates with backups of old images.

Reports from all scans are uploaded as GitHub Artifacts for review.

## 🏗️ Local Development Setup

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- Git
- Yarn/NPM

### Clone & Install
```bash
git clone <your-repo-url>
cd lahbazi
```

#### Backend
```bash
cd backend
npm install
# Set up .env (MongoDB URI, JWT secret, etc.)
npm run dev  # or nodemon
```

#### Frontend
```bash
cd frontend
npm install
npm run dev  # Runs on http://localhost:3000
```

### Run with Docker (Development)
```bash
# Without Nginx (local dev)
docker compose up -d

# With Nginx (production-like proxy)
docker compose --env-file .env -f docker-compose.prod.yml up -d --build
```

### Nginx Setup (if needed locally)
```bash
sudo ln -s /etc/nginx/sites-available/monportfolio /etc/nginx/sites-enabled/
sudo nginx -t  # Verify config
sudo systemctl reload nginx  # Apply changes
```

Access the app at `http://localhost:80` (Nginx) or respective ports.

## 🚀 Production Deployment

1. **Provision Infrastructure** (using Ansible):
   ```bash
   cd devops-scripts/provision
   ansible-playbook -i inventory.ini playbook.yml
   ```
   - Roles: Sets up MongoDB, Nginx, SSL (Certbot), Monitoring (Prometheus/Grafana).

2. **CI/CD Deployment**: Triggered automatically via GitHub Actions. Deploys to VPS.

3. **Stress Testing**:
   ```bash
   cd devops-scripts/stress-test-scripts
   node stress_test.js  # Custom load testing script
   ```

### Monitoring
- Prometheus/Grafana for metrics (deployed via Ansible).
- Access Grafana dashboard post-provisioning.

## 📊 SonarQube Integration
- Configured via `sonar-project.properties`.
- Scans frontend/backend for quality gates.
- View results in SonarCloud (linked via GitHub).

## 🤝 Contributing

1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/DevSecOps-enhancement`).
3. Commit changes (`git commit -m "Add security scan"`).
4. Push to branch (`git push origin feature/DevSecOps-enhancement`).
5. Open PR to `DevSecOps-Dali`; pipeline will validate.

Ensure all security checks pass before merging.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Contact
For issues or feedback, open a GitHub issue.

---

*Built with ❤️ for DevSecOps excellence.*
