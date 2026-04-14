# HNG14 Stage 1 - Personal API (TypeScript + Node.js)

This project is a minimal personal API built for the HNG14 EVOPS Stage 1 task. Nothing too fancy, just bare minimum to demonstrate nginx setup.

## Tech Stack

- Node.js
- TypeScript
- Express

## Local Setup

1. Install dependencies:

   npm install

2. Start in development mode:

   npm run dev

3. Build for production:

   npm run build

4. Run production build:

   npm start

By default, the app runs on port 3000 and listens on localhost.

## Required Endpoints

### GET /

Response:

{
  "message": "API is running"
}

### GET /health

Response:

{
  "message": "healthy"
}

### GET /me

Response:

{
  "name": "Felix Gogodae",
  "email": "felixgogodae777@gmail.com",
  "github": "https://github.com/Trojanhorse7"
}

## Quick Local Test

curl -i http://localhost:3000/
curl -i http://localhost:3000/health
curl -i http://localhost:3000/me

All endpoints return:

- HTTP 200
- Content-Type: application/json

## Deployment (VPS + Nginx Reverse Proxy)

### 1. Install runtime and clone project

- Install Node.js LTS on your VPS.
- Clone this repository and install dependencies:

  npm install
  npm run build

### 2. Run the app on a non-public port

Use PM2 so the app auto-restarts:

npm install -g pm2
pm2 start dist/index.js --name hng
pm2 save
pm2 startup

The app binds to localhost:3000, so it is not exposed directly.

### 3. Configure Nginx reverse proxy

Create Nginx server block, for example at /etc/nginx/sites-available/hng

server {
    listen 80;
    server_name your-domain-or-server-ip;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

Enable config and reload Nginx:

sudo ln -s /etc/nginx/sites-available/hng /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

### 4. Verify deployment

curl -i http://your-domain-or-server-ip/
curl -i http://your-domain-or-server-ip/health
curl -i http://your-domain-or-server-ip/me

## Live URL

My deployed URL:

- http://your-domain-or-server-ip

## Submission Checklist

- Public GitHub repository
- README includes setup, endpoint docs, and live URL
- Nginx proxies traffic to app
- App managed by PM2 (or systemd/supervisor equivalent)
