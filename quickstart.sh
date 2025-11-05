#!/bin/bash

echo "🧿 HashBound Quick Start"
echo "========================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed!"
    echo "📥 Please install Docker first: https://docs.docker.com/get-docker/"
    exit 1
fi

echo "✅ Docker is installed"
echo ""

# Check if container already exists
if [ "$(sudo docker ps -aq -f name=hashbound)" ]; then
    echo "⚠️  Container 'hashbound' already exists"
    echo "🗑️  Removing old container..."
    sudo docker rm -f hashbound
    echo "✅ Old container removed"
    echo ""
fi

echo "📥 Pulling latest HashBound image..."
sudo docker pull mrtimonm/hashbound:latest

if [ $? -eq 0 ]; then
    echo ""
    echo "🚀 Starting HashBound..."
    sudo docker run -d -p 3000:80 --name hashbound --restart unless-stopped mrtimonm/hashbound:latest
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ HashBound is running!"
        echo ""
        echo "🌐 Open your browser and visit:"
        echo "   👉 http://localhost:3000"
        echo ""
        echo "📊 To view logs:"
        echo "   sudo docker logs -f hashbound"
        echo ""
        echo "🛑 To stop:"
        echo "   sudo docker stop hashbound"
        echo ""
    else
        echo ""
        echo "❌ Failed to start container"
        exit 1
    fi
else
    echo ""
    echo "❌ Failed to pull image"
    exit 1
fi
