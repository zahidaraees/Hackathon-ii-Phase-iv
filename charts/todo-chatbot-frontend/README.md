# Todo AI Chatbot Frontend Helm Chart

This Helm chart deploys the Todo AI Chatbot frontend service on Kubernetes.

## Prerequisites

- Kubernetes 1.19+
- Helm 3.0+

## Installing the Chart

To install the chart with the release name `todo-frontend`:

```bash
helm install todo-frontend ./todo-chatbot-frontend
```

## Configuration

The following table lists the configurable parameters of the todo-chatbot-frontend chart and their default values.

| Parameter                      | Description                                     | Default                   |
|-------------------------------|-------------------------------------------------|--------------------------|
| `replicaCount`                | Number of frontend replicas                     | `1`                      |
| `image.repository`            | Frontend image repository                       | `todo-chatbot-frontend`  |
| `image.pullPolicy`            | Image pull policy                               | `IfNotPresent`           |
| `image.tag`                   | Frontend image tag                              | `""` (defaults to appVersion) |
| `service.type`                | Service type                                    | `ClusterIP`              |
| `service.port`                | Service port                                    | `80`                     |
| `ingress.enabled`             | Enable ingress                                  | `true`                   |
| `ingress.hosts[0].host`       | Ingress host                                    | `chart-example.local`    |
| `ingress.hosts[0].paths[0].path` | Ingress path                                 | `/`                      |
| `ingress.hosts[0].paths[0].pathType` | Ingress path type                          | `Prefix`                 |
| `env.NEXT_PUBLIC_API_BASE_URL`| Base URL for API calls                          | `"http://localhost:8000/api"` |

## Usage

Once deployed, the frontend UI will be accessible at the root path `/` via the ingress.

## Scaling

To scale the deployment manually:

```bash
kubectl scale deployment todo-frontend --replicas=2
```