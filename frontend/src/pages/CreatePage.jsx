import { useState } from 'react';
import '../index.css';
import { Link, useNavigate } from 'react-router';
import { ArrowLeftIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';

const CreatePage = () => {
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState(0);
  const [reps, setReps] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!exercise.trim()) {
      toast.error('All fields are required.');
      return;
    }
    if (sets < 1 || reps < 1) {
      toast.error('Sets and Reps cannot be less than 1.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/workouts', {
        exercise,
        sets,
        reps,
      });
      toast.success('Workout created successfully!');
      navigate('/');
    } catch (error) {
      console.log('Error in creating workout', error);
      if (error.response.status === 429) {
        toast.error("Slow down! You're creating workout too fast.", {
          duration: 4000,
          icon: '💀',
        });
      } else {
        toast.error('Failed to create workout.');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className='createpage-main-container'>
      <div className='createpage-container'>
        <Link to={'/'} className='back-btn'>
          <ArrowLeftIcon className='back-arrow' />
          <p className='back-text'>Back to Workouts</p>
        </Link>

        <div className='create-card'>
          <div className='create-card-body'>
            <h2 className='card-exercise'>Create New Workout</h2>
            <form className='form' onSubmit={handleSubmit}>
              <div className='form-control'>
                <label className='create-label'>
                  <span>Exercise</span>
                </label>
                <input
                  type='text'
                  placeholder='Workout Type'
                  className='exercise-input'
                  value={exercise}
                  onChange={(e) => setExercise(e.target.value)}
                />
              </div>
              <div className='form-control'>
                <label className='create-label'>
                  <span>Sets</span>
                </label>
                <input
                  type='number'
                  placeholder='Workout Sets'
                  className='input-exercise'
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                />
              </div>
              <div className='form-control'>
                <label className='create-label'>
                  <span>Reps</span>
                </label>
                <input
                  type='number'
                  placeholder='Workout Reps'
                  className='input-exercise'
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                />
              </div>

              <div className='create-card-action'>
                <button
                  type='submit'
                  className='create-workout-btn'
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Workout'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
