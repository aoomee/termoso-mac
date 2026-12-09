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
  <a href="#docker-compose-部署推荐">Docker Compose</a> ·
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
| **开箱即用多架构镜像** | 自动构建公开镜像 `ghcr.io/aoomee/termoso-server:latest`（`linux/amd64` + `linux/arm64`），默认隐藏内置英文文档 |

</div>

---

## 客户端下载

前往 [**GitHub Releases**](https://github.com/aoomee/termoso-mac/releases/latest) 下载最新 **macOS（Apple Silicon）** `.dmg` 安装包。

> 首次打开若提示“无法验证开发者”或“已损坏”（因采用 Ad-hoc 签名），执行一次即可：
>
> ```bash
> xattr -cr /Applications/Termoso.app
> ```

客户端可完全离线使用（本地加密保险库）；如需多设备同步或团队共享，按下方步骤部署自托管服务端即可。

---

## Docker Compose 部署（推荐）

镜像 `ghcr.io/aoomee/termoso-server:latest` 已内置后端 API（`/api/v1`）与汉化后的 Web 管理后台（`/`），启动时自动完成数据库迁移，**支持 `amd64` 与 `arm64` 服务器免登录直接拉取**。

### 方式一：极简单域名版（推荐个人 / 小团队）

使用 [`deploy/docker-compose.simple.yml`](deploy/docker-compose.simple.yml)，仅需 **1 个域名**（PostgreSQL 18 + Redis 8 + 本地卷存放加密日志，无需额外配置 S3/RustFS）。

#### 1. 拉取配置并生成密钥

```bash
git clone https://github.com/aoomee/termoso-mac.git
cd termoso-mac
cp deploy/.env.example deploy/.env

# 生成两串随机密钥（请妥善备份 TERMOSO_MASTER_KEY！）
openssl rand -base64 32   # 填入 TERMOSO_MASTER_KEY
openssl rand -hex 24      # 填入 POSTGRES_PASSWORD
```

#### 2. 编辑 `deploy/.env`

最少修改以下几项：

```dotenv
TERMOSO_MASTER_KEY=填入上面生成的32字节Base64密钥
POSTGRES_PASSWORD=填入上面生成的数据库密码
TERMOSO_PUBLIC_URL=https://termoso.example.com
TERMOSO_ADMIN_EMAILS=you@example.com
TERMOSO_WEBAUTHN__RP_ID=termoso.example.com
TERMOSO_WEBAUTHN__ORIGINS=https://termoso.example.com,tauri://localhost,http://tauri.localhost

# 纯自用可关闭官网落地页，访问域名直接进入登录页
TERMOSO_LANDING=false

# 如使用内置 Caddy 自动签发 HTTPS 证书，同时取消下面两行注释：
TERMOSO_DOMAIN=termoso.example.com
ACME_EMAIL=you@example.com
```

#### 3. 启动服务

- **A. 使用内置 Caddy 自动申请 Let's Encrypt 证书**（需域名解析到本机且开放 80/443）：

  ```bash
  docker compose -f deploy/docker-compose.simple.yml --profile proxy up -d --wait
  ```

- **B. 服务器已有 Nginx / 宝塔 / 1Panel / Traefik / Cloudflare Tunnel**：

  ```bash
  docker compose -f deploy/docker-compose.simple.yml up -d --wait
  ```

  将反代指向 `http://127.0.0.1:8080`，并开启 **WebSocket 透传**（Nginx 参考配置）：

  ```nginx
  server {
      listen 443 ssl http2;
      server_name termoso.example.com;

      # 你的正规 TLS 证书（Let's Encrypt / Cloudflare 等）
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

验证服务就绪：

```bash
curl -fsS http://127.0.0.1:8080/readyz
```

---

### 方式二：完整标准版（含 RustFS S3 / API Bridge / 自动备份）

如需独立 S3 对象存储（RustFS）存放会话录像、或启用 API Bridge / 定时备份，使用 [`deploy/docker-compose.yml`](deploy/docker-compose.yml)：

1. 在 `deploy/.env` 中额外填写 `RUSTFS_ACCESS_KEY`、`RUSTFS_SECRET_KEY`、`TERMOSO_S3__PUBLIC_ENDPOINT=https://s3.example.com`（使用内置 Caddy 时再填 `TERMOSO_S3_DOMAIN=s3.example.com`）。
2. 启动：

```bash
# 基础栈（API + PostgreSQL + Redis + RustFS）
docker compose -f deploy/docker-compose.yml up -d --wait

# 可选附加组件（可组合使用）
docker compose -f deploy/docker-compose.yml --profile proxy  up -d --wait   # + Caddy 自动 HTTPS
docker compose -f deploy/docker-compose.yml --profile bridge up -d          # + API Bridge
```

---

## 其他部署方式

<details>
<summary><strong>1. 单容器部署（复用已有的 PostgreSQL 与 Redis）</strong></summary>

如果服务器或云厂商已有现成的 PostgreSQL 18 与 Redis 8，可直接单容器运行：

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
<summary><strong>2. Podman Quadlet（systemd 原生托管，支持 Rootful / Rootless）</strong></summary>

适合习惯用 `systemctl` 与 `journalctl` 管理服务的 Linux 主机（Podman 5.0+）：

```bash
# Rootful（系统服务）
sudo install -d -m 0750 /etc/termoso
sudo install -m 0600 deploy/.env /etc/termoso/env
sudo install -m 0600 deploy/quadlet/stack.env.example /etc/termoso/stack.env
sudo nano /etc/termoso/stack.env   # 填入数据库和对象存储密码
sudo cp deploy/quadlet/*.{container,network,volume} /etc/containers/systemd/
sudo systemctl daemon-reload
sudo systemctl start termoso-api
sudo systemctl status 'termoso-*'
```

Rootless 模式及自动更新配置详见 [`docs/SELF_HOSTING.md`](docs/SELF_HOSTING.md#podman-quadlet)。

</details>

<details>
<summary><strong>3. Kubernetes（Helm Chart）</strong></summary>

内置 Helm Chart 位于 [`deploy/helm/termoso`](deploy/helm/termoso)，默认已指向 `ghcr.io/aoomee/termoso-server`：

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

生产环境可关闭 `bundled.*.enabled=false` 并指向托管 PostgreSQL / Redis / S3 服务，API 支持多副本水平扩展。

</details>

<details>
<summary><strong>4. 从源码本地构建（服务端镜像 & macOS 客户端）</strong></summary>

**本地直接编译启动服务端镜像**（无需拉取 GHCR）：

```bash
docker compose -f deploy/docker-compose.simple.yml up -d --build --wait
```

**本地编译 macOS 客户端**（需 Node 22+、Rust 1.94+、Xcode Command Line Tools）：

```bash
./scripts/build-macos-arm64.sh
```

</details>

---

## 连接客户端

1. 在浏览器访问 `https://termoso.example.com`，注册管理员账号并妥善保存 **24 词恢复密钥**。
2. 打开 macOS 客户端 → **登录** → 切换至 **自托管服务器** → 输入你的服务器地址登录即可端到端同步。

> **注意事项**
> - **必须使用受信任的 HTTPS 证书**：客户端内置 Mozilla 根证书，不接受自签 CA（公网请用 Let's Encrypt / Cloudflare 等正规证书；仅限内网或本机调试时可用 `http://`）。
> - **可选 SMTP 发信**：不配置 SMTP 也可正常注册登录与同步；如需邮箱验证、邮件 MFA、新设备审批和团队邀请邮件，在 `.env` 中取消 `TERMOSO_SMTP__*` 注释即可。
> - 更多完整部署细节见 [`docs/SELF_HOSTING_ZH.md`](docs/SELF_HOSTING_ZH.md)。

---

## 更新与备份

**升级到最新镜像**：

```bash
docker compose -f deploy/docker-compose.simple.yml pull
docker compose -f deploy/docker-compose.simple.yml up -d --wait
```

**备份数据库**（务必与 `deploy/.env` 中的 `TERMOSO_MASTER_KEY` 一起妥善保管）：

```bash
docker compose -f deploy/docker-compose.simple.yml exec postgres \
  pg_dump -U termoso -Fc termoso > termoso-$(date +%F).dump
```

---

<div align="center">

<sub>
基于 <a href="https://github.com/termoso/termoso">Termoso</a> 二次优化与汉化 · 遵循 <a href="LICENSE">GNU AGPL-3.0</a> 开源协议
<br />
Termius 是 Termius Corporation 的商标；Termoso 为独立开源项目，与 Termius 无隶属或背书关系。
</sub>

</div>
