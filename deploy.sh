#!/bin/bash

# AI DevOps Command Center - Auto Deployment Script
# Usage: ./deploy.sh
# Tested on: Ubuntu 22.04 LTS / 24.04 LTS

set -e # Exit on error

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}======================================================${NC}"
echo -e "${BLUE}   AI DevOps Command Center - AWS EC2 Deployer        ${NC}"
echo -e "${BLUE}======================================================${NC}"

# 1. System Update
echo -e "${GREEN}[1/8] Updating System Packages...${NC}"
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y curl git nginx build-essential

# 2. Install Node.js 20.x
echo -e "${GREEN}[2/8] Installing Node.js 20.x...${NC}"
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
echo "Node Version: $(node -v)"
echo "NPM Version: $(npm -v)"

# 3. Install PM2 Global
echo -e "${GREEN}[3/8] Installing PM2 Process Manager...${NC}"
sudo npm install -g pm2

# 4. Clone Repository
echo -e "${YELLOW}Enter your GitHub Repository URL (e.g., https://github.com/username/repo.git):${NC}"
read REPO_URL

PROJECT_DIR="ai-devops-command-center"

if [ -d "$PROJECT_DIR" ]; then
    echo -e "${YELLOW}Directory $PROJECT_DIR already exists. Pulling latest changes...${NC}"
    cd $PROJECT_DIR
    git pull
else
    echo -e "${GREEN}[4/8] Cloning Repository...${NC}"
    git clone "$REPO_URL" "$PROJECT_DIR"
    cd "$PROJECT_DIR"
fi

# 5. Environment Setup
echo -e "${GREEN}[5/8] Configuring Environment Variables...${NC}"
if [ ! -f .env.local ]; then
    echo -e "${YELLOW}Please provide the API Keys for the build process (Next.js requires these at build time).${NC}"
    
    echo -n "Enter NEXT_PUBLIC_TAMBO_API_KEY: "
    read TAMBO_KEY
    
    echo -n "Enter NEXT_PUBLIC_TAMBO_URL (default: https://api.tambo.ai/v1): "
    read TAMBO_URL
    TAMBO_URL=${TAMBO_URL:-https://api.tambo.ai/v1}

    # Create .env.local
    cat > .env.local <<EOF
NEXT_PUBLIC_TAMBO_API_KEY=$TAMBO_KEY
NEXT_PUBLIC_TAMBO_URL=$TAMBO_URL
EOF
    echo -e "${GREEN}.env.local created.${NC}"
else
    echo -e "${YELLOW}.env.local already exists. Skipping...${NC}"
fi

# 6. Install & Build
echo -e "${GREEN}[6/8] Installing Dependencies & Building...${NC}"
npm install
npm run build

# 7. Start application with PM2
echo -e "${GREEN}[7/8] Starting Application with PM2...${NC}"
pm2 delete devops-cc 2>/dev/null || true
pm2 start npm --name "devops-cc" -- start
pm2 save
pm2 startup | grep 'sudo' | bash || true # Auto execute startup script if possible, purely best effort

# 8. Configure Nginx Reverse Proxy
echo -e "${GREEN}[8/8] Configuring Nginx Reverse Proxy...${NC}"
sudo rm -f /etc/nginx/sites-enabled/default

# Create nginx config
sudo bash -c 'cat > /etc/nginx/sites-available/devops-cc <<EOF
server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF'

sudo ln -sf /etc/nginx/sites-available/devops-cc /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

echo -e "${BLUE}======================================================${NC}"
echo -e "${BLUE}   DEPLOYMENT COMPLETE!                               ${NC}"
echo -e "${BLUE}======================================================${NC}"
echo -e "${GREEN}Your AI DevOps Command Center should now be accessible at:${NC}"
echo -e "${YELLOW}http://$(curl -s http://checkip.amazonaws.com)${NC}"
echo -e "\n(Ensure your AWS Security Group allows Inbound HTTP traffic on Port 80)"
