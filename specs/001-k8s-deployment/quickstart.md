# Quickstart Guide: Todo AI Chatbot on Minikube

## Prerequisites

Before starting, ensure you have the following installed on your system:

- Docker Desktop or Docker with WSL2 (Windows)
- Minikube (latest stable version)
- Helm 3+
- kubectl
- kubectl-ai and kagent (for AI-Ops integration)

## Setup Instructions

### 1. Start Minikube

```bash
minikube start
```

### 2. Enable Ingress Addon

```bash
minikube addons enable ingress
```

### 3. Verify Minikube Status

```bash
minikube status
```

### 4. Clone or Navigate to the Repository

```bash
cd /path/to/todo-ai-chatbot
```

### 5. Build Docker Images

If you have the source code locally, build the Docker images:

```bash
# For Backend
cd backend
docker build -t todo-chatbot-backend:latest .
cd ..

# For Frontend
cd frontend
docker build -t todo-chatbot-frontend:latest .
cd ..
```

Alternatively, if using Minikube's Docker daemon:
```bash
eval $(minikube docker-env)
# Then run the build commands above
```

### 6. Create Kubernetes Secrets

Create a Kubernetes secret for database credentials and JWT secret:

```bash
kubectl create secret generic db-secret \
  --from-literal=DB_URL="your_neon_db_connection_string_here"

kubectl create secret generic jwt-secret \
  --from-literal=JWT_SECRET_KEY="your_jwt_secret_key_here"
```

### 7. Install Helm Charts

Navigate to the charts directory and install both backend and frontend charts:

```bash
cd charts

# Install backend chart
helm install todo-chatbot-backend ./todo-chatbot-backend \
  --set replicaCount=2 \
  --set image.repository=todo-chatbot-backend \
  --set image.tag=latest

# Install frontend chart
helm install todo-chatbot-frontend ./todo-chatbot-frontend \
  --set image.repository=todo-chatbot-frontend \
  --set image.tag=latest
```

### 8. Verify Installation

Check that all pods are running:

```bash
kubectl get pods
```

Check services and ingress:

```bash
kubectl get svc
kubectl get ingress
```

### 9. Access the Application

Get the Minikube IP:

```bash
minikube ip
```

The application should be accessible at:
- Frontend UI: `http://<MINIKUBE_IP>/`
- Backend API: `http://<MINIKUBE_IP>/api`

Or use the Minikube tunnel for direct access:
```bash
minikube tunnel
```

## Verification Steps

### 1. Test API Endpoints

```bash
# Test backend API
curl http://<MINIKUBE_IP>/api/health

# Test creating a task
curl -X POST http://<MINIKUBE_IP>/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test task", "description": "Test description"}'
```

### 2. Test Frontend UI

Access the UI at `http://<MINIKUBE_IP>/` and verify that:
- The page loads correctly
- You can interact with the chatbot interface
- Task operations (create, update, delete) work as expected

### 3. Test Scaling

Scale the backend replicas using kubectl-ai:

```bash
kubectl scale deployment todo-chatbot-backend --replicas=3
kubectl get pods
```

Verify that the application continues to function correctly with multiple backend replicas.

### 4. Check Logs and Metrics

```bash
# View backend logs
kubectl logs -l app=todo-chatbot-backend

# View frontend logs
kubectl logs -l app=todo-chatbot-frontend

# Use kubectl-ai to view metrics
kubectl ai describe pod
```

## Troubleshooting

### Common Issues

1. **Ingress not accessible**: Ensure the ingress addon is enabled with `minikube addons enable ingress`

2. **Images not found**: Ensure you've built the images in the Minikube Docker environment with `eval $(minikube docker-env)`

3. **Database connection issues**: Verify that the DB_URL secret is correctly set with your Neon DB connection string

4. **Application not responding**: Check pod status with `kubectl get pods` and logs with `kubectl logs <pod-name>`

## Cleanup

To remove the deployment:

```bash
helm uninstall todo-chatbot-backend
helm uninstall todo-chatbot-frontend
kubectl delete secret db-secret jwt-secret
```

To stop Minikube:

```bash
minikube stop
```