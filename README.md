# Static Website on Kubernetes with Load Balancing

This project deploys a simple static HTML/CSS website served via **Nginx** in **Docker** onto a **Kubernetes cluster**.  
It demonstrates **Deployment, Service, Ingress, PV/PVC, and HPA**.

---

## 🚀 Steps to run locally (Minikube example)

1. **Build Docker image**
   ```bash
   docker build -t <YOUR_DOCKERHUB_USERNAME>/static-website:1.0 .
   docker push <YOUR_DOCKERHUB_USERNAME>/static-website:1.0
# k8s-movie-website-
# k8s-movie-website
