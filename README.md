# Redis Books Management API with Reporting & Email Notifications

## Features
- Express API for managing books (with Redis caching)
- Bulk book insertion via cron job
- Bulk insertion status tracking in Redis (per user)
- PDF report generation of bulk insert results
- Email notifications with PDF report attachments
- Multiuser support (user-scoped Redis keys)
- Logging for all cron and email activities

## Tech Stack
- Node.js, Express
- Redis (via ioredis)
- node-cron
- pdfkit
- nodemailer
- winston (logging)

## Setup Instructions
1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start Redis server** (if not running):
   ```sh
   redis-server
   ```
3. **Start the API:**
   ```sh
   npx nodemon src/index.js
   ```
4. **Simulate multiple users:**
   - Use API endpoints to submit bulk book insertions for different users (see sample requests in `README.md`).
   - The cron jobs will process and report per user.

## Project Structure
- `src/index.js` - Main entry, Express app
- `src/redisClient.js` - Redis connection
- `src/logger.js` - Winston logger
- `src/bulkInsertCron.js` - Bulk insertion cron job
- `src/reportCron.js` - Report generation & email cron job
- `src/pdfReport.js` - PDF report generator
- `src/emailer.js` - Email sending logic
- `src/users.js` - User data (for demo)

## Environment Variables
Create a `.env` file with:
```
REDIS_URL=redis://localhost:6379
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
```

## Logging
All cron job and email activities are logged to the console and `logs/app.log`.

## Sample API Usage
See below for sample requests to simulate multiple users.

---
