#!/usr/bin/env bash
set -euo pipefail
APP_DIR="$(cd "$(dirname "$0")" && pwd)"
if [[ "$EUID" -ne 0 ]]; then echo "请使用 sudo bash deploy.sh 运行。"; exit 1; fi
if [[ "$APP_DIR" != /opt/* && "$APP_DIR" != /srv/* ]]; then echo "请先把整个模板解压到 /opt/birthday-wish-template，再运行本脚本。"; exit 1; fi
NODE_BIN="$(command -v node || true)"
if [[ -z "$NODE_BIN" ]]; then echo "未找到 Node.js，请先安装 Node.js 22 或更高版本。"; exit 1; fi
NODE_MAJOR="$("$NODE_BIN" -p 'Number(process.versions.node.split(".")[0])')"
if [[ "$NODE_MAJOR" -lt 22 ]]; then echo "需要 Node.js 22 或更高版本，当前版本：$("$NODE_BIN" --version)"; exit 1; fi
if ! command -v npm >/dev/null 2>&1; then echo "未找到 npm。"; exit 1; fi
if ! id birthday-wish >/dev/null 2>&1; then useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin birthday-wish; fi
mkdir -p "$APP_DIR/data" "$APP_DIR/uploads"
cd "$APP_DIR"
npm install --omit=dev --no-audit --no-fund
if command -v openssl >/dev/null 2>&1; then ADMIN_PASSWORD="$(openssl rand -hex 20)"
else ADMIN_PASSWORD="$("$NODE_BIN" -e "process.stdout.write(require('crypto').randomBytes(20).toString('hex'))")"; fi
cat > /etc/birthday-wish-template.env <<EOF
NODE_ENV=production
HOST=0.0.0.0
PORT=8000
ADMIN_PASSWORD=$ADMIN_PASSWORD
EOF
chmod 600 /etc/birthday-wish-template.env
chown -R birthday-wish:birthday-wish "$APP_DIR/data" "$APP_DIR/uploads"
cat > /etc/systemd/system/birthday-wish-template.service <<EOF
[Unit]
Description=Birthday Wish Template
After=network.target
[Service]
Type=simple
User=birthday-wish
Group=birthday-wish
WorkingDirectory=$APP_DIR
EnvironmentFile=/etc/birthday-wish-template.env
ExecStart=$NODE_BIN $APP_DIR/server.mjs
Restart=always
RestartSec=3
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=$APP_DIR/data $APP_DIR/uploads
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now birthday-wish-template
if command -v ufw >/dev/null 2>&1 && ufw status 2>/dev/null | grep -qi active; then ufw allow 8000/tcp; fi
echo
echo "部署完成。"
echo "后台地址：http://服务器公网IP:8000/admin"
echo "收件人地址：http://服务器公网IP:8000/"
echo "后台初始密码：$ADMIN_PASSWORD"
echo "密码保存在 /etc/birthday-wish-template.env（仅 root 可读）。"
echo "请另在云厂商安全组放行 TCP 8000。HTTP 仅适合临时测试，正式使用请配置 HTTPS。"
