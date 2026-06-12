# 🌊 XiaoXi (晓溪)

> A liquid-glass design portfolio for AI Motion & Creative Design, driven by a Next.js full-stack architecture.

[![Next.js](https://img.shields.io/badge/Next.js-15.1%20(App%20Router)-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4.0-38bdf8?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Animate-ff0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Prisma](https://img.shields.io/badge/Prisma-v6.19-2d3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ed?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![Oracle Cloud](https://img.shields.io/badge/Oracle%20Cloud-Free%20Tier-f35e19?style=flat-square&logo=oracle&logoColor=white)](https://www.oracle.com/cloud/)

XiaoXi Studio is a high-fidelity creative portfolio showcasing AI creations, Motion Graphics (MG), Television Commercials (TVC), Information Flows, and Game Content. It features a premium **Frosted Liquid Glass UI** with interactive cursor-tracking spotlights, drag-and-merge physics sandboxes, and smooth page transitions.

---

## 📂 Project Architecture

For AI Agents and developer quick references, this is the layout of the codebase:

```bash
├── prisma/
│   └── schema.prisma         # Prisma database schema definition (PostgreSQL)
├── src/
│   ├── app/                  # Next.js App Router root folder
│   │   ├── admin/            # Administrative pages (dashboard settings, portfolio upload)
│   │   ├── api/              # RESTful API route endpoints
│   │   │   ├── admin/upload/ # Endpoint for file uploader to Cloud S3 Storage
│   │   │   ├── contact/      # Contact info endpoints (email, wechat, resume)
│   │   │   ├── skills/       # Skills tag CRUD endpoint
│   │   │   └── works/        # Creative works collection endpoint
│   │   ├── works/            # Portfolio viewer page (filter & showcase)
│   │   ├── globals.css       # Tailwind CSS v4 variables & glassmorphic custom classes
│   │   └── layout.tsx        # Global page layout wrapping metadata, Navbar & Footer
│   ├── components/           # Reusable React components
│   │   ├── LiquidFilter.tsx  # SVG displacement gooey liquid filter (safari-friendly)
│   │   ├── LiquidGlassDemo.tsx # Interactive physics drag-and-merge sandbox
│   │   ├── SpotlightCard.tsx # Cursor-tracking spotlight specular highlight wrapper
│   │   ├── WorkDetailModal.tsx # Multi-source video preview modal with lazy-loader buffer
│   │   └── Navbar.tsx        # Centered sticky capsule navigation with sliding layoutId indicator
│   └── lib/                  # Business utilities
│       ├── prisma.ts         # Singleton database connection client
│       └── local-db.json     # SQLite-compatible fallback database for local environments
├── Dockerfile                # Multi-stage production Node.js builder & runner configuration
├── docker-compose.yml        # Orchestration containing Postgres db, Web app, and Nginx proxy
├── nginx.conf                # Nginx proxy mapping HTTP/HTTPS, gzip, and 150MB body sizes
└── deploy.sh                 # One-click shell deployment script with SSL bootstrapping
```

---

## 🚀 One-Click Deployment Guide

This application is optimized for containerized deployments via Docker. Follow the steps below for production setup.

### Step 1: Environment Dependencies
Ensure the target server has the following components installed and running:
* **Node.js**: `v20.x` or higher (for local development/building)
* **Docker Engine**: `v24.x` or higher
* **Docker Compose**: `v2.x` or higher

### Step 2: Environment Variables
Create a `.env.production` file in the root of the project. Split configuration keys exactly as shown:

```env
# ==========================================
# 🔌 APPLICATION SETTINGS
# ==========================================
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
NEXT_TELEMETRY_DISABLED=1

# ==========================================
# 🗄️ DATABASE CONNECTION (MANDATORY)
# ==========================================
# Credentials used to initialize PostgreSQL container
DB_USER=xiaoxi_admin
DB_PASSWORD=X1aoX1_Secure_Pass_2026!
DB_NAME=xiaoxi_portfolio

# Next.js app connection string pointing to internal "db" host
DATABASE_URL=postgresql://xiaoxi_admin:X1aoX1_Secure_Pass_2026!@db:5432/xiaoxi_portfolio?schema=public
PRISMA_CLIENT_ENGINE_TYPE=library

# ==========================================
# ☁️ CLOUD OBJECT STORAGE (MANDATORY)
# ==========================================
# External S3-Compatible credentials (e.g. AWS S3, Oracle Object Storage, Cloudflare R2)
# Large MG/TVC video uploads are streamed directly to this bucket.
S3_ACCESS_KEY_ID=your_access_key_id_here
S3_SECRET_ACCESS_KEY=your_secret_access_key_here
S3_BUCKET=xiaoxi-assets-bucket
S3_REGION=us-west-1
S3_ENDPOINT=https://your-namespace.compat.objectstorage.us-west-1.oraclecloud.com
S3_CDN_URL=https://cdn.xxx.xoxox.bond

# ==========================================
# 🔑 SECURITY
# ==========================================
ADMIN_SECRET_KEY=generate_a_secure_token_hash_here
```

### Step 3: Run One-Click Production Boot
Initialize and launch the multi-container configuration in the background:

```bash
# Mark deployment script executable
chmod +x deploy.sh

# Run the deployment pipeline
sudo ./deploy.sh
```

> [!NOTE]
> The `deploy.sh` script automates code synchronization (`git pull`), configures iptables/ufw ports, checks and generates SSL fallbacks, starts database nodes, executes Prisma migrations safely inside an isolated temporary node environment, compiles Next.js in production standalone mode, rebuilds the containers without downtime, and cleans up old image caches.

---

## 📡 API Specification

The following endpoints are defined to manage state and assets dynamically:

| Method | Endpoint | Description | Payload Input (JSON / Multipart) | Output Response Schema |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/works` | Retrieves filtered portfolio works. | Query parameter: `?type=AI作品` | `WorkItem[]` containing videos and tags |
| **POST** | `/api/works` | Uploads and persists a new portfolio item. | `{ title: string, description: string, type: string, coverUrl: string, tags: string[], videos: [{ label: string, url: string }] }` | `{ success: true, project: Project }` |
| **GET** | `/api/skills` | Retrieves sorted skill tag items. | None | `SkillTag[]` sorted by `order` |
| **POST** | `/api/skills` | Inserts or updates skill pills. | `{ name: string, category: string, order: number }` | `{ success: true, tag: SkillTag }` |
| **POST** | `/api/admin/upload` | Streams files to external cloud storage. | Multipart Form containing `"file"` | `{ success: true, url: string }` |

---

## 🛠️ Oracle Cloud Firewall & Internal Network Troubleshooting

Oracle Cloud Infrastructure (OCI) Free Tier virtual machine configurations have strict firewall rules and network layers that can intercept incoming connections. Follow these configurations to ensure a successful launch:

### 1. Configure OCI Virtual Cloud Network (VCN) Firewall
By default, Oracle VM instances reject ports `80` and `443` at the network level. 
1. Log in to the **Oracle Cloud Console**.
2. Navigate to **Networking** $\rightarrow$ **Virtual Cloud Networks** $\rightarrow$ Select your VCN.
3. Under Resources, click **Security Lists** $\rightarrow$ Click your default security list.
4. Click **Add Ingress Rules** and configure these two ports:
   * **Source CIDR**: `0.0.0.0/0` (Allow all traffic)
   * **IP Protocol**: `TCP`
   * **Destination Port Range**: `80, 443`
5. Save the configuration.

### 2. Configure Host Linux OS Firewall (iptables / UFW)
Oracle's default Ubuntu/Oracle Linux image has default firewall rules which override standard Docker exposures. You must flush them or allow traffic:

```bash
# If using UFW:
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw reload

# If using iptables (Standard Oracle Linux defaults):
sudo iptables -I INPUT 6 -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT 6 -p tcp --dport 443 -j ACCEPT
sudo iptables-save | sudo tee /etc/sysconfig/iptables
```

### 3. PostgreSQL Docker Network Isolation
To protect your databases from malicious scanners, port `5432` is locked inside the container system.
* In `docker-compose.yml`, the `db` service exposes `5432` using `expose` instead of `ports`.
* This allows the `web` container (connected to `xiaoxi-network`) to access the DB on `db:5432` but blocks external access to the database port from the public internet entirely.

### 4. Zero-Config SSL Bootstrapping & Self-signed Fallback
Running Nginx with certificate requirements inside Docker usually leads to a boot loop if the host does not already have SSL files.
* **Auto Fallback**: The `deploy.sh` script automatically detects if certificate files exist. If they do not, it spins up a temporary Alpine container with `openssl` to generate temporary self-signed certificates under `/etc/letsencrypt/live/xxx.xoxox.bond/` on the host.
* **Nginx Launch**: Nginx loads these fallback certificates and successfully boots, opening up port `80`.
* **Certbot Registration**: The script then executes containerized Certbot client to obtain real certificates via the ACME challenge.
* **Hot Swap**: If the challenge succeeds (i.e. DNS records point to your VM IP), Certbot overwrites the dummy files with real Let's Encrypt certificates and reloads Nginx dynamically via `nginx -s reload` with **zero downtime**.
* **Manual Trigger**: If DNS propagation was delayed, you can manually trigger the registration after updating your DNS:
  ```bash
  sudo ./deploy.sh --init-ssl
  ```
