# Termoso 自托管部署指南（中文版）

本仓库已对自托管服务端与 Web 管理后台完成全方位简体中文汉化，并统一为与 macOS 客户端一致的 Apple 极简大圆角蓝视觉风格，默认隐藏内置文档（`/docs`）。

## 推荐方案：极简单域名部署（个人 / 小团队）

使用 `deploy/docker-compose.simple.yml`，只需要 **1 个域名**，加密会话日志存放在本地数据卷，无需额外配置 S3/RustFS：

### 1. 准备配置

```bash
git clone https://github.com/aoomee/termoso-mac.git
cd termoso-mac
cp deploy/.env.example deploy/.env
```

生成随机密钥与密码：

```bash
# 生成 TERMOSO_MASTER_KEY（务必妥善备份！）
openssl rand -base64 32

# 生成 POSTGRES_PASSWORD
openssl rand -hex 24
```

编辑 `deploy/.env`，最少修改以下几项：

```dotenv
TERMOSO_MASTER_KEY=刚才生成的32字节Base64密钥
POSTGRES_PASSWORD=刚才生成的数据库密码
TERMOSO_PUBLIC_URL=https://termoso.你的域名.com
TERMOSO_ADMIN_EMAILS=你的邮箱@example.com
TERMOSO_WEBAUTHN__RP_ID=termoso.你的域名.com
TERMOSO_WEBAUTHN__ORIGINS=https://termoso.你的域名.com,tauri://localhost,http://tauri.localhost

# 纯自用可关闭官网落地页，访问首页直接进登录页：
TERMOSO_LANDING=false

# 如使用内置 Caddy 自动签发 HTTPS 证书，同时填写：
TERMOSO_DOMAIN=termoso.你的域名.com
ACME_EMAIL=你的邮箱@example.com
```

### 2. 启动服务

**方式 A：使用内置 Caddy 自动申请 Let's Encrypt 证书**（需域名已解析到当前服务器且开放 80/443 端口）：

```bash
docker compose -f deploy/docker-compose.simple.yml --profile proxy up -d --wait
```

**方式 B：服务器已有 Nginx / 宝塔 / 1Panel / Traefik / Cloudflare Tunnel**：

```bash
docker compose -f deploy/docker-compose.simple.yml up -d --wait
```

然后将你的反代转发到 `http://127.0.0.1:8080`（确保开启 **WebSocket 支持**，即转发 `Upgrade` / `Connection` 请求头，并透传 `X-Forwarded-For`）。

验证服务就绪：

```bash
curl -fsS http://127.0.0.1:8080/readyz
```

> 提示：如果尚未推送到 GHCR 公开镜像，或者想在服务器本机直接从源码编译，给命令加上 `--build` 即可：
> `docker compose -f deploy/docker-compose.simple.yml up -d --build --wait`

### 3. 连接桌面端 / 移动端

1. 先在浏览器打开 `https://termoso.你的域名.com`，注册你的管理员账号并保存 **24 词恢复密钥**。
2. 打开你编译好的 macOS Termoso 客户端 → **登录** → 切换到 **自托管服务器**，输入 `https://termoso.你的域名.com` 登录即可端到端加密同步。

> **证书注意**：客户端内置 Mozilla 根证书，不接受自签证书；公网请使用 Let's Encrypt / Cloudflare 等正规受信任 TLS 证书。局域网或本机调试可使用 `http://`。

## 标准完整版（含 RustFS S3 / API Bridge / 自动备份）

如果需要独立的 S3 对象存储（RustFS）或 API Bridge，请使用 `deploy/docker-compose.yml`（需额外配置 `TERMOSO_S3__PUBLIC_ENDPOINT` 和 `TERMOSO_S3_DOMAIN`）。

## 自动构建 Docker 镜像

仓库已内置 `.github/workflows/build-server-docker.yml`，推送到 `main` 分支或在 GitHub Actions 手动触发后，会自动构建并推送 `linux/amd64` + `linux/arm64` 多架构镜像至：

```
ghcr.io/aoomee/termoso-server:latest
```

> 首次推送后，建议到 GitHub Package 设置中将该镜像可见性设为 `Public`，服务器即可直接免密 `docker compose pull`。
