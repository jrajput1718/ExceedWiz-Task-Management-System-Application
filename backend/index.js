const express = require('express');
const cors = require('cors');
require('dotenv').config();   // <-- load before anything else
const connectDB = require('./config/db.config');
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

// Connect to MongoDB
connectDB();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Swagger
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/tasks', require('./routes/task.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/organizations', require('./routes/organization.routes'));

app.get('', (req, res) => {
  res.send('API is running... <br><a href="/api-docs">View API Documentation</a>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(` API Documentation: http://localhost:${PORT}/api-docs`);
});
