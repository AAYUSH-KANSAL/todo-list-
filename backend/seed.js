const mongoose = require('mongoose');
require('dotenv').config();
const Task = require('./models/taskModel');
const data = require('./taskflow-data.json');

// Seed MongoDB from taskflow-data.json
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskflow')
  .then(async () => {
    await Task.deleteMany({});
    await Task.insertMany(data);
    console.log(`Seeded ${data.length} tasks`);
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seed error:', err.message);
    process.exit(1);
  });
