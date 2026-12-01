# Fenix Service API

A lightweight Node.js API for general website service status, configuration, and notifications.

## Requirements
- Node.js 20+
- npm
- GitHub account
- Render account

## Install locally
Clone the repository, then:

```bash
cd fenix-service
npm install
npm start
```
The server runs on `http://localhost:3000` by default.

## API endpoints
- `GET /` — basic service information
- `GET /health` — health check
- `GET /api/status` — service status and version
- `GET /api/config` — public website configuration
- `GET /api/notifications` — sample notifications

## Environment variables
- `PORT`: provided automatically by Render
- `NODE_ENV`: set to `production`
- `SITE_NAME`: public website display name
- `ALLOWED_ORIGINS`: comma-separated allowed origins, e.g. `https://example.com,https://www.example.com`

If `ALLOWED_ORIGINS` is empty, browser origins are not restricted. For production, set this variable to the exact site origins you want to allow.

## Deploy on Render
1. Push this project to a GitHub repository.
2. In Render, choose **New → Web Service** and connect that repository.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add environment variables (recommended):
   - `NODE_ENV` = `production`
   - `SITE_NAME` = `FenixPay`
   - `ALLOWED_ORIGINS` = your exact Blogger origin(s), such as `https://your-blog.blogspot.com`
6. Deploy.

## Test after deployment
Replace `YOUR_RENDER_URL` with your service URL:
- `https://YOUR_RENDER_URL/health`
- `https://YOUR_RENDER_URL/api/status`
- `https://YOUR_RENDER_URL/api/config`
- `https://YOUR_RENDER_URL/api/notifications`

This service is standalone and does not connect to wallet, payment, Gmail, or redeem-code systems. Notifications are sample data and configuration is read-only.
