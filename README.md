# 📄 Dockerized PostgreSQL & MinIO Access Guide

## Overview
This guide explains how to connect to:
1. **PostgreSQL Database**
2. **MinIO S3 Storage**
using **Container IP Addresses** from **external tools** (e.g., pgAdmin, DBeaver, S3 clients).

---

## 🐘 PostgreSQL Database Connection

### 🔑 Credentials:
| Field           | Value                |
|-----------------|---------------------|
| Username         | `admin`              |
| Password         | `admin123`           |
| Database Name    | `mydb`               |
| Port             | `5432`               |

### 🖥️ How to Find PostgreSQL Container IP:
1. Run this command to get container IP:
   ```bash
   docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <postgres_container_id>
   ```
   Example:
   ```bash
   docker ps  # Get container ID for 'postgres'
   docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' 7c8e5a5b1e89
   ```

2. The output will be an IP like: `172.20.0.2`.

### 🗒️ pgAdmin (or DBeaver) Connection Settings:
| Field              | Value                          |
|--------------------|-------------------------------|
| Hostname / Address  | `<Container IP>` (e.g., `172.20.0.2`) |
| Port                | `5432`                         |
| Username            | `admin`                        |
| Password            | `admin123`                     |
| Database            | `mydb`                         |

---

## 🪣 MinIO S3 Console & API Access

### 🔑 Credentials:
| Field         | Value              |
|---------------|--------------------|
| Username      | `minioadmin`       |
| Password      | `minioadmin123`    |

### 🖥️ How to Find MinIO Container IP:
1. Run:
   ```bash
   docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <minio_container_id>
   ```
   Example:
   ```bash
   docker ps  # Get container ID for 'minio'
   docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' a123f4d5b678
   ```

2. The output will be something like: `172.20.0.3`.

### 🌐 MinIO Web Console Access:
- URL: `http://<MinIO Container IP>:9001`
  - Example: `http://172.20.0.3:9001`
- Login with:
  - Username: `minioadmin`
  - Password: `minioadmin123`

### 🔗 S3 API Endpoint (For S3 Clients / SDKs):
- S3 Endpoint: `http://<MinIO Container IP>:9000`
  - Example: `http://172.20.0.3:9000`
- Access Key: `minioadmin`
- Secret Key: `minioadmin123`

---

## ⚡ Helpful Aliases for Workflow
Add these to your shell config (`.bashrc` or `.zshrc`):
```bash
alias updb='docker-compose up -d postgres minio'       # Start DB & MinIO in background
alias upapi='docker-compose up backend'                 # Start FastAPI backend (logs shown)
alias buildapi='docker-compose up --build backend'      # Rebuild and start backend
alias restartapi='docker-compose restart backend'       # Restart only backend container
alias downall='docker-compose down'                     # Stop all containers and networks
alias logsapi='docker-compose logs -f backend'          # Follow backend logs
alias logsdb='docker-compose logs -f postgres'          # Follow PostgreSQL logs
alias logsminio='docker-compose logs -f minio'          # Follow MinIO logs
```

Apply the changes:
```bash
source ~/.bashrc   # For Bash
# OR
source ~/.zshrc    # For Zsh
```

---

## 📝 Notes:
- If you **restart Docker daemon**, container IPs may change.
- Alternatively, you can use **Docker Compose Network Alias Names** (e.g., `postgres` and `minio` inside containers), but external apps like pgAdmin will require IPs unless port forwarding is used.
- You can always **port-map MinIO and PostgreSQL to localhost** via `ports` in `docker-compose.yml` for easier access.