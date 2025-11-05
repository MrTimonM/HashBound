#!/bin/bash

echo "🐳 Building HashBound Docker Image..."
echo ""

# Build the Docker image
docker build -t hashbound:latest .

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Docker image built successfully!"
    echo ""
    echo "To run the container:"
    echo "  docker run -d -p 3000:80 --name hashbound hashbound:latest"
    echo ""
    echo "Or use docker-compose:"
    echo "  docker-compose up -d"
    echo ""
else
    echo ""
    echo "❌ Docker build failed!"
    exit 1
fi
