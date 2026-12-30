# Kubernetes-Based Deployment System

Node.js app deployed on Minikube with Docker and Kubernetes.

## Run
    minikube start
    minikube addons enable metrics-server
    minikube image build -t kubernetes-app:v1 .
    minikube kubectl -- apply -f deployment.yaml -f service.yaml -f hpa.yaml
    minikube kubectl -- rollout restart deployment kubernetes-app
    minikube service kubernetes-app-service --url

## Check
    minikube kubectl -- get deployments,pods,services,hpa
    minikube kubectl -- top pods
