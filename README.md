<div align="center">

<img src="web/public/favicon.svg" alt="Termoso" width="76" height="76" />

<h1>Termoso</h1>

<p>
  <strong>开源、端到端加密的 SSH / SFTP 客户端与零知识自托管同步服务</strong>
</p>

<p>
  基于 <a href="https://github.com/termoso/termoso">termoso/termoso</a> · 全量简体中文汉化 · Apple 极简大圆角蓝 UI · macOS 原生构建 + 双架构自托管镜像
</p>

<p>
  <a href="https://github.com/aoomee/termoso-mac/releases/latest">
    <img src="https://img.shields.io/github/v/release/aoomee/termoso-mac?label=macOS%20Release&color=0071E3&style=flat-square" alt="macOS Release" />
  </a>
  <a href="https://github.com/users/aoomee/packages/container/package/termoso-server">
    <img src="https://img.shields.io/badge/GHCR-amd64%20%7C%20arm64-0071E3?style=flat-square&logo=docker&logoColor=white" alt="Docker Image" />
  </a>
  <a href="https://github.com/aoomee/termoso-mac/actions/workflows/build-server-docker.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/aoomee/termoso-mac/build-server-docker.yml?label=Server%20CI&style=flat-square" alt="Server CI" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-AGPL--3.0-555555?style=flat-square" alt="License" />
  </a>
</p>

<p>
  <a href="#客户端下载">客户端下载</a> ·
  <a href="#dockge--面板直接部署推荐">Dockge / 面板部署</a> ·
  <a href="#其他部署方式">其他部署方式</a> ·
  <a href="#连接客户端">连接客户端</a> ·
  <a href="#更新与备份">更新与备份</a>
</p>

</div>

---

<div align="center">

| 核心特性 | 说明 |
| :--- | :--- |
| **Apple 极简视觉统一** | 桌面端与自托管 Web 后台、通知邮件均采用统一的大圆角胶囊设计与 Apple 蓝配色，支持深浅双色 |
| **全方位简体中文** | 桌面端、Web 管理控制台、落地页、SMTP 通知邮件、SSO 回调页与 SSH ID 页面完整汉化 |
| **零知识端到端加密** | XChaCha20-Poly1305 本地加密 + OPAQUE 零知识认证，服务端仅存密文，无任何遥测与追踪 |
| **开箱即用双架构镜像** | 公开镜像 `ghcr.io/aoomee/termoso-server:latest`（`amd64` + `arm64`），免登录直接拉取，默认隐藏内置文档 |

</div>

---

## 客户端下载

前往 [**GitHub Releases**](https://github.com/aoomee/termoso-mac/releases/latest) 下载最新 **macOS（Apple Silicon）** `.dmg` 安装包。

> 首次打开若提示“无法验证开发者”或“已损坏”（Ad-hoc 签名），执行一次即可：
>
> ```bash
> xattr -cr /Applications/Termoso.app
> ```

客户端可完全离线使用；如需多设备端到端同步，按下方直接部署自托管服务端即可。

---

## Dockge / 面板直接部署（推荐）

无需 `git clone`，直接复制到 **Dockge** / **1Panel** / **Portainer** / **Komodo** / **飞牛 fnOS** / **群晖 Container Manager** 的编排框即可启动。

> 先准备两串随机密钥（可在任意终端执行，或使用密码生成器生成）：
> - `TERMOSO_MASTER_KEY`：32 字节 Base64（`openssl rand -base64 32`，**务必备份！丢失将无法读取服务端密钥**）
> - `POSTGRES_PASSWORD`：随机数据库密码（`openssl rand -hex 24`）

### 1. 复制 `compose.yaml`（粘贴到 Dockge 左侧编排框）

```yaml
services:
  api:
    image: ghcr.io/aoomee/termoso-server:latest
    restart: unless-stopped
    environment:
      TERMOSO_BIND: 0.0.0.0:8080
      TERMOSO_MASTER_KEY: ${TERMOSO_MASTER_KEY:?请设置 TERMOSO_MASTER_KEY}
      TERMOSO_PUBLIC_URL: ${TERMOSO_PUBLIC_URL:?请设置 TERMOSO_PUBLIC_URL}
      TERMOSO_ADMIN_EMAILS: ${TERMOSO_ADMIN_EMAILS:-}
      TERMOSO_SERVER_NAME: ${TERMOSO_SERVER_NAME:-Termoso}
      TERMOSO_DATABASE_URL: postgres://termoso:${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}@postgres:5432/termoso
      TERMOSO_REDIS_URL: redis://redis:6379
      TERMOSO_LOGS_DIR: /var/lib/termoso/logs
      TERMOSO_LANDING: ${TERMOSO_LANDING:-false}
      TERMOSO_DOCS: "false"
      TERMOSO_MIN_CLIENT_VERSION: "0.12.1"
      TERMOSO_TRUST_PROXY: "true"
      # 可选：通行密钥（Passkey）支持
      # TERMOSO_WEBAUTHN__RP_ID: termoso.example.com
      # TERMOSO_WEBAUTHN__ORIGINS: https://termoso.example.com,tauri://localhost,http://tauri.localhost
      # 可选：SMTP 发信（邮箱验证 / 邮件 MFA / 新设备审批；不配也可正常使用）
      # TERMOSO_SMTP__HOST: smtp.example.com
      # TERMOSO_SMTP__PORT: "587"
      # TERMOSO_SMTP__USERNAME: ""
      # TERMOSO_SMTP__PASSWORD: ""
      # TERMOSO_SMTP__SECURITY: starttls
      # TERMOSO_SMTP__FROM: "Termoso <no-reply@example.com>"
    ports:
      # 如反代在本机且不希望对外暴露 8080，可改为 127.0.0.1:8080:8080
      - "${TERMOSO_PORT:-8080}:8080"
    volumes:
      - logs:/var/lib/termoso/logs
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    healthcheck:
      test: ["CMD", "/usr/local/bin/termoso-server", "--healthcheck"]
      interval: 15s
      timeout: 5s
      retries: 5
      start_period: 30s
    read_only: true
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true

  postgres:
    image: postgres:18-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: termoso
      POSTGRES_DB: termoso
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}
    volumes:
      - postgres:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U termoso -d termoso"]
      interval: 5s
      timeout: 3s
      retries: 20
    security_opt:
      - no-new-privileges:true

  redis:
    image: redis:8-alpine
    restart: unless-stopped
    command: ["redis-server", "--save", "60", "1", "--appendonly", "no", "--maxmemory-policy", "noeviction"]
    volumes:
      - redis:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 20
    security_opt:
      - no-new-privileges:true

volumes:
  postgres:
  redis:
  logs:
```

### 2. 复制 `.env`（粘贴到 Dockge 右侧环境变量框，按实际修改）

```dotenv
# 必填：32 字节 Base64 密钥（openssl rand -base64 32）
TERMOSO_MASTER_KEY=请替换为你生成的32字节Base64密钥

# 必填：数据库密码（openssl rand -hex 24）
POSTGRES_PASSWORD=请替换为你生成的随机密码

# 必填：你的公网访问地址（反代后的 HTTPS 域名）
TERMOSO_PUBLIC_URL=https://termoso.example.com

# 必填：管理员邮箱（注册后自动获得管理员权限）
TERMOSO_ADMIN_EMAILS=you@example.com

# 可选：端口、站点名称、是否显示官网落地页（false = 直接进登录页）
TERMOSO_PORT=8080
TERMOSO_SERVER_NAME=Termoso
TERMOSO_LANDING=false
```

### 3. 配置反向代理

点击 **Deploy / 启动** 后，用你现有的 **Nginx Proxy Manager / 1Panel / 宝塔 / Lucky / Cloudflare Tunnel / Caddy** 将域名反代到 `http://<服务器IP>:8080`，**务必开启 WebSocket 支持**。

<details>
<summary><strong>Nginx 手动反代参考配置</strong></summary>

```nginx
server {
    listen 443 ssl http2;
    server_name termoso.example.com;

    ssl_certificate     /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade           $http_upgrade;
        proxy_set_header Connection        "upgrade";
        proxy_read_timeout 3600s;
    }
}
```

</details>

---

## 其他部署方式

<details>
<summary><strong>1. Dockge 带自动 HTTPS 版（零额外配置文件，内置 Caddy 自动签发证书）</strong></summary>

如果服务器没装其他反代面板，且 80/443 端口空闲、域名已解析到本机，直接把下面内容贴进 Dockge 即可自动申请 Let's Encrypt 证书（无需挂载 Caddyfile）：

```yaml
services:
  api:
    image: ghcr.io/aoomee/termoso-server:latest
    restart: unless-stopped
    environment:
      TERMOSO_BIND: 0.0.0.0:8080
      TERMOSO_MASTER_KEY: ${TERMOSO_MASTER_KEY:?请设置 TERMOSO_MASTER_KEY}
      TERMOSO_PUBLIC_URL: https://${TERMOSO_DOMAIN:?请设置 TERMOSO_DOMAIN}
      TERMOSO_ADMIN_EMAILS: ${TERMOSO_ADMIN_EMAILS:-}
      TERMOSO_SERVER_NAME: ${TERMOSO_SERVER_NAME:-Termoso}
      TERMOSO_DATABASE_URL: postgres://termoso:${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}@postgres:5432/termoso
      TERMOSO_REDIS_URL: redis://redis:6379
      TERMOSO_LOGS_DIR: /var/lib/termoso/logs
      TERMOSO_LANDING: ${TERMOSO_LANDING:-false}
      TERMOSO_DOCS: "false"
      TERMOSO_MIN_CLIENT_VERSION: "0.12.1"
      TERMOSO_TRUST_PROXY: "true"
    volumes:
      - logs:/var/lib/termoso/logs
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    read_only: true
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true

  caddy:
    image: caddy:2-alpine
    restart: unless-stopped
    command: ["caddy", "reverse-proxy", "--from", "${TERMOSO_DOMAIN}", "--to", "api:8080"]
    ports:
      - "80:80"
      - "443:443"
      - "443:443/udp"
    volumes:
      - caddy_data:/data
      - caddy_config:/config
    depends_on:
      - api
    security_opt:
      - no-new-privileges:true

  postgres:
    image: postgres:18-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: termoso
      POSTGRES_DB: termoso
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}
    volumes:
      - postgres:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U termoso -d termoso"]
      interval: 5s
      timeout: 3s
      retries: 20
    security_opt:
      - no-new-privileges:true

  redis:
    image: redis:8-alpine
    restart: unless-stopped
    command: ["redis-server", "--save", "60", "1", "--appendonly", "no", "--maxmemory-policy", "noeviction"]
    volumes:
      - redis:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 20
    security_opt:
      - no-new-privileges:true

volumes:
  postgres:
  redis:
  logs:
  caddy_data:
  caddy_config:
```

右侧 `.env`：
```dotenv
TERMOSO_DOMAIN=termoso.example.com
TERMOSO_MASTER_KEY=请替换为你生成的32字节Base64密钥
POSTGRES_PASSWORD=请替换为你生成的随机密码
TERMOSO_ADMIN_EMAILS=you@example.com
TERMOSO_LANDING=false
```

</details>

<details>
<summary><strong>2. Dockge 完整 S3 版（含 RustFS 对象存储，用于大规模会话录像）</strong></summary>

```yaml
services:
  api:
    image: ghcr.io/aoomee/termoso-server:latest
    restart: unless-stopped
    environment:
      TERMOSO_BIND: 0.0.0.0:8080
      TERMOSO_MASTER_KEY: ${TERMOSO_MASTER_KEY:?请设置 TERMOSO_MASTER_KEY}
      TERMOSO_PUBLIC_URL: ${TERMOSO_PUBLIC_URL:?请设置 TERMOSO_PUBLIC_URL}
      TERMOSO_ADMIN_EMAILS: ${TERMOSO_ADMIN_EMAILS:-}
      TERMOSO_DATABASE_URL: postgres://termoso:${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}@postgres:5432/termoso
      TERMOSO_REDIS_URL: redis://redis:6379
      TERMOSO_S3__ENDPOINT: http://rustfs:9000
      TERMOSO_S3__PUBLIC_ENDPOINT: ${TERMOSO_S3__PUBLIC_ENDPOINT:?请设置 S3 公网地址}
      TERMOSO_S3__BUCKET: ${S3_BUCKET:-termoso-logs}
      TERMOSO_S3__ACCESS_KEY: ${RUSTFS_ACCESS_KEY:-termoso}
      TERMOSO_S3__SECRET_KEY: ${RUSTFS_SECRET_KEY:?请设置 RUSTFS_SECRET_KEY}
      TERMOSO_S3__REGION: us-east-1
      TERMOSO_LANDING: ${TERMOSO_LANDING:-false}
      TERMOSO_DOCS: "false"
      TERMOSO_MIN_CLIENT_VERSION: "0.12.1"
      TERMOSO_TRUST_PROXY: "true"
    ports:
      - "${TERMOSO_PORT:-8080}:8080"
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
      rustfs:
        condition: service_healthy
    read_only: true
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true

  postgres:
    image: postgres:18-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: termoso
      POSTGRES_DB: termoso
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?请设置 POSTGRES_PASSWORD}
    volumes:
      - postgres:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U termoso -d termoso"]
      interval: 5s
      timeout: 3s
      retries: 20

  redis:
    image: redis:8-alpine
    restart: unless-stopped
    command: ["redis-server", "--save", "60", "1", "--appendonly", "no", "--maxmemory-policy", "noeviction"]
    volumes:
      - redis:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 20

  rustfs:
    image: rustfs/rustfs:1.0.0
    restart: unless-stopped
    environment:
      RUSTFS_ACCESS_KEY: ${RUSTFS_ACCESS_KEY:-termoso}
      RUSTFS_SECRET_KEY: ${RUSTFS_SECRET_KEY:?请设置 RUSTFS_SECRET_KEY}
      RUSTFS_CONSOLE_ENABLE: "true"
    ports:
      - "${RUSTFS_PORT:-9000}:9000"
      - "127.0.0.1:${RUSTFS_CONSOLE_PORT:-9001}:9001"
    volumes:
      - rustfs:/data
    healthcheck:
      test: ["CMD", "curl", "-fsS", "http://127.0.0.1:9000/health"]
      interval: 5s
      timeout: 5s
      retries: 20

volumes:
  postgres:
  redis:
  rustfs:
```

</details>

<details>
<summary><strong>3. 命令行 Docker Compose（克隆仓库部署）</strong></summary>

```bash
git clone https://github.com/aoomee/termoso-mac.git && cd termoso-mac
cp deploy/.env.example deploy/.env && nano deploy/.env

# 极简单域名版（无 S3）
docker compose -f deploy/docker-compose.simple.yml --profile proxy up -d --wait

# 或完整版（含 RustFS S3）
docker compose -f deploy/docker-compose.yml --profile proxy up -d --wait
```

</details>

<details>
<summary><strong>4. 单容器 <code>docker run</code>（复用已有 PostgreSQL / Redis）</strong></summary>

```bash
docker run -d --name termoso-server --restart unless-stopped \
  -p 127.0.0.1:8080:8080 \
  -v termoso_logs:/var/lib/termoso/logs \
  -e TERMOSO_MASTER_KEY="$(openssl rand -base64 32)" \
  -e TERMOSO_PUBLIC_URL="https://termoso.example.com" \
  -e TERMOSO_DATABASE_URL="postgres://user:pass@pg-host:5432/termoso" \
  -e TERMOSO_REDIS_URL="redis://redis-host:6379" \
  -e TERMOSO_LOGS_DIR="/var/lib/termoso/logs" \
  -e TERMOSO_ADMIN_EMAILS="you@example.com" \
  -e TERMOSO_TRUST_PROXY="true" \
  -e TERMOSO_DOCS="false" \
  -e TERMOSO_MIN_CLIENT_VERSION="0.12.1" \
  ghcr.io/aoomee/termoso-server:latest
```

</details>

<details>
<summary><strong>5. Podman Quadlet（systemd 原生管理）</strong></summary>

```bash
sudo install -d -m 0750 /etc/termoso
sudo install -m 0600 deploy/.env /etc/termoso/env
sudo install -m 0600 deploy/quadlet/stack.env.example /etc/termoso/stack.env
sudo nano /etc/termoso/stack.env
sudo cp deploy/quadlet/*.{container,network,volume} /etc/containers/systemd/
sudo systemctl daemon-reload && sudo systemctl start termoso-api
```

</details>

<details>
<summary><strong>6. Kubernetes（Helm Chart）</strong></summary>

```bash
helm install termoso deploy/helm/termoso \
  --namespace termoso --create-namespace \
  --set secrets.TERMOSO_MASTER_KEY="$(openssl rand -base64 32)" \
  --set config.TERMOSO_PUBLIC_URL=https://termoso.example.com \
  --set config.TERMOSO_WEBAUTHN__RP_ID=termoso.example.com \
  --set config.TERMOSO_ADMIN_EMAILS=you@example.com \
  --set bundled.postgres.password="$(openssl rand -hex 16)" \
  --set bundled.rustfs.secretKey="$(openssl rand -hex 16)" \
  --set ingress.enabled=true \
  --set ingress.hosts[0].host=termoso.example.com
```

</details>

<details>
<summary><strong>7. 从源码本地构建（Docker 镜像 & macOS 客户端）</strong></summary>

```bash
# 本地编译服务端 Docker 镜像
docker compose -f deploy/docker-compose.simple.yml up -d --build --wait

# 本地编译 macOS 客户端（需 Node 22+、Rust 1.94+、Xcode Command Line Tools）
./scripts/build-macos-arm64.sh
```

</details>

---

## 连接客户端

1. 浏览器访问 `https://termoso.example.com`，注册管理员账号并保存 **24 词恢复密钥**。
2. 打开 macOS 客户端 → **登录** → **自托管服务器** → 填入你的域名登录即可端到端同步。

> **注意事项**
> - **必须使用受信任的 HTTPS 证书**：客户端内置 Mozilla 根证书，不认自签 CA（公网请使用 Let's Encrypt / Cloudflare 等正规证书；仅本机或内网测试可用 `http://`）。
> - 更多细节参考 [`docs/SELF_HOSTING_ZH.md`](docs/SELF_HOSTING_ZH.md)。

---

## 更新与备份

- **Dockge / 面板升级**：在面板里点 **Update（拉取最新镜像并重启）** 即可，数据库迁移会自动执行。
- **命令行升级**：`docker compose pull && docker compose up -d --wait`。
- **备份数据库**（务必与 `TERMOSO_MASTER_KEY` 一同保存）：

```bash
docker exec <你的postgres容器名> pg_dump -U termoso -Fc termoso > termoso-$(date +%F).dump
```

---

<div align="center">

<sub>
基于 <a href="https://github.com/termoso/termoso">Termoso</a> 二次优化与汉化 · 遵循 <a href="LICENSE">GNU AGPL-3.0</a> 开源协议
<br />
Termius 是 Termius Corporation 的商标；Termoso 为独立开源项目，与 Termius 无隶属或背书关系。
</sub>

</div>
