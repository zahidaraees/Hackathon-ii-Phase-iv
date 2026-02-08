# Todo AI Chatbot Backend Helm Chart

This Helm chart deploys the Todo AI Chatbot backend service on Kubernetes.

## Prerequisites

- Kubernetes 1.19+
- Helm 3.0+

## Installing the Chart

To install the chart with the release name `todo-backend`:

```bash
helm install todo-backend ./todo-chatbot-backend
```

## Configuration

The following table lists the configurable parameters of the todo-chatbot-backend chart and their default values.

| Parameter                      | Description                                     | Default                   |
|-------------------------------|-------------------------------------------------|--------------------------|
| `replicaCount`                | Number of backend replicas                      | `2`                      |
| `image.repository`            | Backend image repository                        | `todo-chatbot-backend`   |
| `image.pullPolicy`            | Image pull policy                               | `IfNotPresent`           |
| `image.tag`                   | Backend image tag                               | `""` (defaults to appVersion) |
| `service.type`                | Service type                                    | `ClusterIP`              |
| `service.port`                | Service port                                    | `80`                     |
| `ingress.enabled`             | Enable ingress                                  | `true`                   |
| `ingress.hosts[0].host`       | Ingress host                                    | `chart-example.local`    |
| `ingress.hosts[0].paths[0].path` | Ingress path                                 | `/api`                   |
| `ingress.hosts[0].paths[0].pathType` | Ingress path type                          | `Prefix`                 |
| `database.host`               | Database host                                   | `""`                     |
| `database.port`               | Database port                                   | `5432`                   |
| `database.name`               | Database name                                   | `""`                     |
| `database.sslMode`            | Database SSL mode                               | `disable`                |
| `jwt.secretKey`               | JWT secret key                                  | `""`                     |

## Usage

Once deployed, the backend API will be accessible at `/api` path via the ingress.

## Scaling

To scale the deployment manually:

```bash
kubectl scale deployment todo-backend --replicas=3
```

Or using kubectl-ai:

```bash
kubectl ai "scale todo-backend to 3 replicas"
```