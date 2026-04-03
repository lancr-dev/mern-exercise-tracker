import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import path from 'path';
import connectDB from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';
import workoutRoutes from './routes/workoutRoutes.js';

const app = express();
const PORT = process.env.PORT;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== 'production') {
  app.use(
    cors({
      origin: 'http://localhost:5173',
    }),
  );
}
app.use(express.json());
app.use(rateLimiter);

app.use('/api/workouts', workoutRoutes);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'dist', 'index.html'));
  });
}

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log('Server is running on PORT:', PORT);
    });
  } catch (error) {
    console.log('Internal server error:', error.message);
    process.exit(1);
  }
};

startServer();
