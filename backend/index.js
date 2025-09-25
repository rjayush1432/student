import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import studentsRouter from './routes/students.js';

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use('/api/students', studentsRouter);

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/studentdb';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

app.get('/', (req, res) => {
  res.send('Backend is running and connected to MongoDB!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
