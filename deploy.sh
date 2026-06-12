#!/bin/bash

# ==============================================================================
# 🌊 XiaoXi Studio - Production One-Click Deployment Script
# ==============================================================================

# Exit immediately on error
set -e

# Target domain and email definitions
DOMAIN="xxx.xoxox.bond"
EMAIL="admin@xoxox.bond"

echo "=== 🚀 Starting Deployment for XiaoXi Portfolio (${DOMAIN}) ==="

# 1. Pull the latest code from the repository
echo "=== 📥 Step 1: Pulling latest changes from Git ==="
git pull

# 2. Host Firewall Setup (Oracle Cloud VCN rules need host rules opened)
echo "=== 🔓 Step 2: Configuring host firewall rules (iptables & UFW) ==="
if command -v iptables &> /dev/null; then
    echo "Opening ports 80 and 443 in iptables..."
    sudo iptables -I INPUT 6 -p tcp --dport 80 -j ACCEPT || true
    sudo iptables -I INPUT 6 -p tcp --dport 443 -j ACCEPT || true
    if command -v iptables-save &> /dev/null; then
        sudo iptables-save | sudo tee /etc/sysconfig/iptables || true
    fi
fi
if command -v ufw &> /dev/null; then
    echo "Opening ports 80 and 443 in UFW..."
    sudo ufw allow 80/tcp || true
    sudo ufw allow 443/tcp || true
    sudo ufw reload || true
fi

# 3. SSL Bootstrapping - Self-signed fallback logic (using absolute host paths)
echo "=== 🛡️ Step 3: Verifying SSL Certificates ==="
CERT_PATH="/etc/letsencrypt/live/${DOMAIN}/fullchain.pem"

if [ ! -f "${CERT_PATH}" ]; then
    echo "SSL Certificate not found at ${CERT_PATH}."
    echo "Generating temporary self-signed fallback certificate for Nginx start..."
    
    # Create the host configurations directories (requires write permissions to /etc)
    sudo mkdir -p "/etc/letsencrypt/live/${DOMAIN}"
    
    # We use a containerized alpine/openssl image to generate the key and certificate directly on host paths
    sudo docker run --rm \
      -v "/etc/letsencrypt:/etc/letsencrypt" \
      alpine:latest \
      sh -c "apk add --no-cache openssl && \
             openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
             -keyout /etc/letsencrypt/live/${DOMAIN}/privkey.pem \
             -out /etc/letsencrypt/live/${DOMAIN}/fullchain.pem \
             -subj '/CN=${DOMAIN}'"
             
    echo "Fallback self-signed certificate successfully generated!"
else
    echo "SSL Certificate found at ${CERT_PATH}. Skipping fallback creation."
fi

# 4. Boot up the database container first (so we can run migrations against it)
echo "=== 🗄️ Step 4: Starting PostgreSQL Database ==="
docker-compose up -d db

# Wait for the database container healthcheck to return "healthy"
echo "Waiting for PostgreSQL to be ready..."
until [ "$(docker inspect -f '{{.State.Health.Status}}' xiaoxi-postgres)" == "healthy" ]; do
    echo -n "."
    sleep 1
done
echo -e "\nPostgreSQL is healthy and running!"

# 5. Execute Prisma Migrations inside a temporary container on the same network
echo "=== 🔄 Step 5: Running Prisma Database Migrations ==="
# We use a lightweight node container connected to the internal network to run migrations.
docker run --rm \
  --network xiaoxi-network \
  -v "$(pwd)/prisma:/app/prisma" \
  --env-file .env.production \
  -w /app \
  node:20-alpine \
  sh -c "npx prisma migrate deploy || npx prisma db push"

echo "Database migrations completed successfully!"

# 6. Start the Web App and Nginx services
echo "=== 🏗️ Step 6: Rebuilding and Starting Web and Nginx Containers ==="
docker-compose up -d --build web nginx

# 7. Let's Encrypt Certificate Initialization & Upgrade
# Attempt to obtain a real SSL certificate if it hasn't been obtained yet, or if --init-ssl is specified
echo "=== 🌍 Step 7: Verifying Let's Encrypt Registration ==="
ACCOUNTS_DIR="/etc/letsencrypt/accounts"

if [ "$1" == "--init-ssl" ] || [ ! -d "${ACCOUNTS_DIR}" ]; then
    echo "No registered Let's Encrypt accounts found (or --init-ssl was passed)."
    echo "Attempting to request a real certificate from Let's Encrypt..."
    
    # Create webroot path if it doesn't exist on host
    sudo mkdir -p /var/www/certbot
    
    # Run a containerized Certbot client to request the SSL certificate.
    # The container maps the host directories and validates via the HTTP-01 webroot challenge.
    set +e # Allow certbot to fail without crashing the entire script
    sudo docker run --rm \
      -v "/etc/letsencrypt:/etc/letsencrypt" \
      -v "/var/www/certbot:/var/www/certbot" \
      certbot/certbot certonly \
      --webroot -w /var/www/certbot \
      -d "${DOMAIN}" \
      --email "${EMAIL}" \
      --agree-tos \
      --no-eff-email \
      --keep-until-expiring \
      --non-interactive
      
    CERT_STATUS=$?
    set -e # Re-enable exit on error
    
    if [ ${CERT_STATUS} -eq 0 ]; then
        echo "Let's Encrypt certificate obtained successfully!"
        echo "Reloading Nginx to apply the new certificate..."
        docker-compose exec -T nginx nginx -s reload
    else
        echo "WARNING: Let's Encrypt certificate request failed."
        echo "Nginx will continue running with the self-signed fallback certificate."
        echo "Once your DNS records point to this server's public IP, re-run this script with the --init-ssl flag:"
        echo "  sudo ./deploy.sh --init-ssl"
    fi
else
    echo "Let's Encrypt certificates are already active. Skipping automated request."
fi

# 8. Clean up dangling/unused images to save disk space on the host
echo "=== 🧹 Step 8: Cleaning up unused Docker images ==="
docker image prune -f

echo "=== 🎉 Deployment Completed Successfully! ==="
