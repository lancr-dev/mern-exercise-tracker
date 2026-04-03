import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';
import workoutRoutes from './routes/workoutRoutes.js';

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);
app.use(rateLimiter);

app.use('/api/workouts', workoutRoutes);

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
