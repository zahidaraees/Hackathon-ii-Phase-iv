<!-- SYNC IMPACT REPORT
Version change: N/A → 1.0.0 (Initial version)
List of modified principles: N/A (New constitution)
Added sections: All sections are new to this project
Removed sections: N/A
Templates requiring updates: 
- ✅ .specify/templates/plan-template.md - Updated to reflect new principles
- ✅ .specify/templates/spec-template.md - Updated to reflect new principles  
- ✅ .specify/templates/tasks-template.md - Updated to reflect new principles
Follow-up TODOs: None
-->
# Todo AI Chatbot – Cloud-Native Deployment (Hackathon II, Phase IV) Constitution

## Core Principles

### Reproducibility
All deployment steps must be documented and repeatable on any developer machine.

### Scalability
Backend and frontend must run as stateless services, supporting horizontal scaling.

### Security
Secrets (JWT, DB credentials) must be managed via Kubernetes Secrets, never hardcoded.

### Portability
Helm charts must work both on Minikube (local) and be adaptable for cloud (Phase V).

### Observability
Logs and metrics must be accessible via kubectl-ai/kagent for AI‑Ops automation.

### AI‑Ops Integration
kagent must be integrated for scaling and monitoring commands.

## Key Standards

Containerization: Backend (FastAPI + MCP) and frontend (Next.js) must each have Dockerfiles.

Orchestration: Helm charts must define deployments, services, and ingress for both apps.

Database: Neon DB connection must be configurable via environment variables and secrets.

Ingress: Minikube ingress must expose frontend UI and backend API endpoints.

AI‑Ops: kubectl-ai and kagent must be integrated for scaling and monitoring commands.

## Constraints

Environment: Minikube (latest stable), Helm 3+, Docker Desktop or WSL2 backend.

Replicas: Minimum 2 replicas for backend to demonstrate stateless scaling.

Secrets: JWT secret and DB URL stored in Kubernetes Secrets, mounted via env vars.

Ingress: Single domain routing (e.g., /api → backend, / → frontend).

Documentation: README must include setup instructions for Minikube + Helm deployment.

## Governance
All deployments must comply with the listed principles; Deviations require explicit approval; Success criteria must be met before phase completion; Use README.md for runtime deployment guidance

**Version**: 1.0.0 | **Ratified**: 2026-02-08 | **Last Amended**: 2026-02-08