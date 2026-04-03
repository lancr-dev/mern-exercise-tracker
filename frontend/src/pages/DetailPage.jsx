import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react';

const DetailPage = () => {
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchWorkout = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/workouts/${id}`);
        setWorkout(res.data);
      } catch (error) {
        console.log('Error in fetching workout', error);
        toast.error('Failed to fetch workout.');
      } finally {
        setLoading(false);
      }
    };

    fetchWorkout(); // ✅ CALL FUNCTION
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this workout?'))
      return;

    try {
      await api.delete(`/workouts/${id}`);
      toast.success('Workout deleted successfully.');
      navigate('/'); // ✅ redirect after delete
    } catch (error) {
      console.log('Error deleting workout', error);
      toast.error('Failed to delete workout.');
    }
  };

  const handleSave = async () => {
    if (!workout.exercise.trim()) {
      toast.error('Please add exercise type.');
      return;
    }
    if (workout.sets < 1 || workout.reps < 1) {
      toast.error('Sets and Reps cannot be less than 1.');
      return;
    }
    setSaving(true);
    try {
      await api.put(`/workouts/${id}`, workout);
      toast.success('Workout updated successfully.');
      navigate('/');
    } catch (error) {
      console.log('Error updating workout', error);
      toast.error('Failed to update workout.');
    } finally {
      setSaving(false);
    }
  };

  // ✅ Prevent crash while loading or null
  if (loading || !workout) {
    return (
      <div className='loading-icon'>
        <LoaderIcon className='spinner' />
      </div>
    );
  }

  return (
    <div className='detail-page-main'>
      <div className='detail-page-container'>
        <div className='child-container'>
          <div>
            <Link to={'/'} className='detail-back-btn'>
              <ArrowLeftIcon className='detail-arrow-icon' />
            </Link>

            <button onClick={handleDelete} className='detail-delete-btn'>
              <Trash2Icon className='detail-trash-icon' />
              Delete Note
            </button>
          </div>

          <div className='detail-card'>
            <div className='detail-card-body'>
              <div className='detail-form-control'>
                <label className='detail-label'>
                  <span>Exercise</span>
                </label>
                <input
                  type='text'
                  placeholder='Workout Type'
                  className='detail-input'
                  value={workout?.exercise || ''}
                  onChange={(e) =>
                    setWorkout({ ...workout, exercise: e.target.value })
                  }
                />
              </div>

              <div className='detail-form-control'>
                <label className='detail-label'>
                  <span>Sets</span>
                </label>
                <input
                  type='number'
                  placeholder='Workout Sets'
                  className='detail-exercise'
                  value={workout?.sets || ''}
                  onChange={(e) =>
                    setWorkout({ ...workout, sets: e.target.value })
                  }
                />
              </div>

              <div className='detail-form-control'>
                <label className='detail-label'>
                  <span>Reps</span>
                </label>
                <input
                  type='number'
                  placeholder='Workout Reps'
                  className='detail-exercise'
                  value={workout?.reps || ''}
                  onChange={(e) =>
                    setWorkout({ ...workout, reps: e.target.value })
                  }
                />
              </div>

              <div className='detail-card-actions'>
                <button
                  className='detail'
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
