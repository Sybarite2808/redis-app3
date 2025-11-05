const express = require('express');
const logger = require('./logger');
require('dotenv').config();
require('./bulkInsertCron');
require('./reportCron');

const app = express();
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('Books Management API is running.');
});

// (Optional) Endpoint to trigger bulk insert for a user (for testing)
// In real app, this would accept userId and books array
app.post('/bulk-insert/:userId', (req, res) => {
  // For demo, just log and return
  logger.info(`Received bulk insert request for user ${req.params.userId}`);
  res.json({ message: 'Bulk insert request received (cron will process).' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
});
