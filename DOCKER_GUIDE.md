# 🐳 HashBound Docker Guide

## Overview
HashBound is now available as a Docker container! This guide will help you deploy and run HashBound anywhere in the world using Docker.

---

## 📦 Quick Start

### Prerequisites
- Docker installed on your system
- Internet connection

### Pull and Run (Easiest Method)
```bash
# Pull the image from Docker Hub
docker pull mrtimonm/hashbound:latest

# Run the container
docker run -d -p 3000:80 --name hashbound mrtimonm/hashbound:latest

# Access at http://localhost:3000
```

---

## 🚀 Deployment Options

### Option 1: Using Docker Run
```bash
# Basic deployment
docker run -d \
  -p 3000:80 \
  --name hashbound \
  --restart unless-stopped \
  mrtimonm/hashbound:latest
```

### Option 2: Using Docker Compose
Create a `docker-compose.yml`:
```yaml
version: '3.8'

services:
  hashbound:
    image: mrtimonm/hashbound:latest
    ports:
      - "3000:80"
    restart: unless-stopped
    container_name: hashbound-app
```

Then run:
```bash
docker-compose up -d
```

---

## 🔧 Configuration

### Port Mapping
By default, HashBound runs on port 3000. You can change this:
```bash
# Run on port 8080 instead
docker run -d -p 8080:80 --name hashbound mrtimonm/hashbound:latest
```

### Production Deployment
For production with custom domain:
```bash
docker run -d \
  -p 80:80 \
  --name hashbound \
  --restart always \
  mrtimonm/hashbound:latest
```

---

## 📋 Docker Commands Reference

### Container Management
```bash
# View running containers
docker ps

# View all containers (including stopped)
docker ps -a

# Stop the container
docker stop hashbound

# Start the container
docker start hashbound

# Restart the container
docker restart hashbound

# Remove the container
docker rm hashbound

# Force remove (if running)
docker rm -f hashbound
```

### Logs and Monitoring
```bash
# View logs
docker logs hashbound

# Follow logs in real-time
docker logs -f hashbound

# View last 100 lines
docker logs --tail 100 hashbound

# Check container stats
docker stats hashbound
```

### Image Management
```bash
# List images
docker images

# Pull latest version
docker pull mrtimonm/hashbound:latest

# Remove image
docker rmi mrtimonm/hashbound:latest

# Remove unused images
docker image prune
```

---

## 🌍 Cloud Deployment

### Deploy on AWS EC2
```bash
# Connect to your EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Docker
sudo apt update
sudo apt install docker.io -y
sudo systemctl start docker

# Run HashBound
sudo docker run -d -p 80:80 --name hashbound --restart always \
  mrtimonm/hashbound:latest
```

### Deploy on DigitalOcean Droplet
```bash
# SSH into droplet
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Run HashBound
docker run -d -p 80:80 --name hashbound --restart always \
  mrtimonm/hashbound:latest
```

### Deploy on Google Cloud Platform
```bash
# Use Google Cloud Shell or SSH
gcloud compute ssh your-instance-name

# Run HashBound
sudo docker run -d -p 80:80 --name hashbound --restart always \
  mrtimonm/hashbound:latest
```

---

## 🔄 Updating to Latest Version

```bash
# Stop and remove old container
docker stop hashbound
docker rm hashbound

# Pull latest image
docker pull mrtimonm/hashbound:latest

# Run new container
docker run -d -p 3000:80 --name hashbound --restart unless-stopped \
  mrtimonm/hashbound:latest
```

Or with docker-compose:
```bash
docker-compose pull
docker-compose up -d
```

---

## 🛡️ Security Best Practices

1. **Use HTTPS**: Deploy behind a reverse proxy (nginx) with SSL
2. **Firewall**: Only expose necessary ports
3. **Updates**: Regularly update to latest version
4. **Monitoring**: Set up logging and monitoring

### Example with Nginx Reverse Proxy
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 🐛 Troubleshooting

### Container won't start
```bash
# Check logs
docker logs hashbound

# Check if port is in use
sudo netstat -tulpn | grep :3000

# Try a different port
docker run -d -p 8080:80 --name hashbound mrtimonm/hashbound:latest
```

### Cannot connect to application
```bash
# Check if container is running
docker ps

# Check container IP
docker inspect hashbound | grep IPAddress

# Test from inside container
docker exec -it hashbound wget -O- http://localhost
```

### Permission denied
```bash
# Add user to docker group (Linux)
sudo usermod -aG docker $USER
newgrp docker

# Or use sudo
sudo docker run -d -p 3000:80 --name hashbound mrtimonm/hashbound:latest
```

---

## 📊 Performance Optimization

### Resource Limits
```bash
# Limit memory and CPU
docker run -d \
  -p 3000:80 \
  --memory="512m" \
  --cpus="1.0" \
  --name hashbound \
  mrtimonm/hashbound:latest
```

### Health Check
```bash
# Check if app is responding
curl http://localhost:3000

# Automated health check in docker-compose
version: '3.8'
services:
  hashbound:
    image: mrtimonm/hashbound:latest
    ports:
      - "3000:80"
    healthcheck:
      test: ["CMD", "wget", "-q", "--spider", "http://localhost"]
      interval: 30s
      timeout: 10s
      retries: 3
```

---

## 🌐 What's Included

The HashBound Docker image includes:
- ✅ Complete built application
- ✅ Pre-configured smart contract (Sepolia testnet)
- ✅ IPFS integration with Pinata
- ✅ Optimized Nginx web server
- ✅ All necessary assets and configurations

**No deployment needed!** Just pull and run.

---

## 📞 Support

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Check USER_GUIDE.md for usage instructions
- **Community**: Join our Discord/Telegram (if available)

---

## 📝 License

This project is part of the HashBound ecosystem, built for NodeOps.

---

## 🎉 You're Ready!

HashBound is now accessible from anywhere in the world. Share the Docker image with your users and they can deploy it in seconds!

```bash
# Share this command with users:
docker run -d -p 3000:80 --name hashbound --restart unless-stopped \
  mrtimonm/hashbound:latest
```

Visit **http://localhost:3000** to start using HashBound! 🚀
