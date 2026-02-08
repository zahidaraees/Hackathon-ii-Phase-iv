# Todo AI Chatbot - Kubernetes Deployment

This repository contains the Todo AI Chatbot application deployed on Kubernetes using Helm charts and Minikube.

## Architecture

The application consists of two main components:

- **Backend**: FastAPI application serving the API
- **Frontend**: Next.js application providing the user interface

## Prerequisites

- Docker Desktop or Docker with WSL2 (Windows)
- Minikube (latest stable version)
- Helm 3+
- kubectl
- kubectl-ai and kagent (for AI-Ops integration)

## Environment Setup

1. Start Minikube:
   ```bash
   minikube start
   ```

2. Enable Ingress addon:
   ```bash
   minikube addons enable ingress
   ```

3. Verify Minikube status:
   ```bash
   minikube status
   ```

## Deployment

### 1. Build Docker Images

First, build the Docker images for both backend and frontend:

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

### 2. Create Kubernetes Secrets

Create Kubernetes secrets for database credentials and JWT secret:

```bash
kubectl create secret generic todo-chatbot-backend-db-secret \
  --from-literal=DATABASE_URL="your_neon_db_connection_string_here"

kubectl create secret generic todo-chatbot-backend-jwt-secret \
  --from-literal=JWT_SECRET_KEY="your_jwt_secret_key_here"
```

### 3. Install Helm Charts

Navigate to the charts directory and install both backend and frontend charts:

```bash
cd charts

# Install backend chart
helm install todo-chatbot-backend ./todo-chatbot-backend \
  --set replicaCount=2 \
  --set image.repository=todo-chatbot-backend \
  --set image.tag=latest \
  --set database.host="your-db-host" \
  --set database.name="your-db-name" \
  --set jwt.secretKey="your-jwt-secret"

# Install frontend chart
helm install todo-chatbot-frontend ./todo-chatbot-frontend \
  --set image.repository=todo-chatbot-frontend \
  --set image.tag=latest \
  --set env.NEXT_PUBLIC_API_BASE_URL="http://$(minikube ip)/api"
```

### 4. Verify Installation

Check that all pods are running:

```bash
kubectl get pods
```

Check services and ingress:

```bash
kubectl get svc
kubectl get ingress
```

## Accessing the Application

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

## AI-Ops Integration

The deployment includes integration with kubectl-ai and kagent for AI-powered operations:

### Scaling Backend Replicas

To scale the backend replicas using AI commands:

```bash
kubectl ai "scale deployment todo-chatbot-backend to 3 replicas"
```

### Checking Logs and Metrics

View logs:
```bash
kubectl logs -l app=todo-chatbot-backend
kubectl logs -l app=todo-chatbot-frontend
```

View metrics with kubectl-ai:
```bash
kubectl ai describe pod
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

Scale the backend replicas:
```bash
kubectl scale deployment todo-chatbot-backend --replicas=3
kubectl get pods
```

Verify that the application continues to function correctly with multiple backend replicas.

## Cleanup

To remove the deployment:

```bash
helm uninstall todo-chatbot-backend
helm uninstall todo-chatbot-frontend
kubectl delete secret todo-chatbot-backend-db-secret
kubectl delete secret todo-chatbot-backend-jwt-secret
```

To stop Minikube:

```bash
minikube stop
```

## Troubleshooting

### Common Issues

1. **Ingress not accessible**: Ensure the ingress addon is enabled with `minikube addons enable ingress`

2. **Images not found**: Ensure you've built the images in the Minikube Docker environment with `eval $(minikube docker-env)`

3. **Database connection issues**: Verify that the DATABASE_URL secret is correctly set with your Neon DB connection string

4. **Application not responding**: Check pod status with `kubectl get pods` and logs with `kubectl logs <pod-name>`

## Constitutional Compliance

This deployment follows the constitutional principles:

- **Reproducibility**: All deployment steps are documented for judges to reproduce
- **Scalability**: Backend supports horizontal scaling with minimum 2 replicas
- **Security**: Secrets managed via Kubernetes Secrets, not hardcoded
- **Portability**: Helm charts work on Minikube and adaptable for cloud
- **Observability**: Logs and metrics accessible via kubectl-ai
- **AI-Ops Integration**: kubectl-ai and kagent integrated for operations