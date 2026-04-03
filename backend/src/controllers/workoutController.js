import mongoose from 'mongoose';
import Workout from '../models/Workout.js';

export async function createWorkout(req, res) {
  try {
    const { exercise, sets, reps } = req.body;

    if (!exercise || !sets || !reps) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const workout = await Workout.create({ exercise, sets, reps });

    res.status(201).json({ message: 'Workout created successfully.', workout });
  } catch (error) {
    console.error('Error in createWorkout', error);
    res.status(500).json({ message: 'Failed to create workout.' });
  }
}

export async function getWorkouts(req, res) {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });

    res.status(200).json(workouts);
  } catch (error) {
    console.error('Error in getWorkouts', error);
    res.status(500).json({ message: 'Failed to fetch workouts.' });
  }
}

export async function getWorkoutById(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid workout ID.' });
    }

    const workout = await Workout.findById(id);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found.' });
    }

    res.status(200).json(workout);
  } catch (error) {
    console.error('Error in getWorkoutById', error);
    res.status(500).json({ message: 'Failed to fetch workout.' });
  }
}

export async function updateWorkout(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid workout ID.' });
    }

    const workout = await Workout.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after', // returns updated content
      runValidators: true, //apply schema validation
    });

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found.' });
    }

    res.status(200).json({ message: 'Workout updated successfully.', workout });
  } catch (error) {
    console.error('Error in updateWorkout', error);
    res.status(500).json({ message: 'Failed to update workout.' });
  }
}

export async function deleteWorkout(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid workout ID.' });
    }

    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found.' });
    }

    res.status(200).json({ message: 'Workout deleted successfully.' });
  } catch (error) {
    console.error('Error in deleteWorkout', error);
    res.status(500).json({ message: 'Failed to delete workout.' });
  }
}
