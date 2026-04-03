import { PenSquareIcon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router';
import { formatDate } from '../lib/utils';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const WorkoutCard = ({ workout, setWorkouts }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm('Are you sure you want to delete this workout?'))
      return;

    try {
      await api.delete(`/workouts/${id}`);
      setWorkouts((prev) => prev.filter((workout) => workout._id !== id)); // updates the UI browser immediately after delete request
      toast.success('Workout deleted successfully.');
    } catch (error) {
      console.error('Error in handleDelete', error);
      toast.error('Failed to delete workout.');
    }
  };
  return (
    <Link to={`/workout/${workout._id}`} className='workout-cards'>
      <div className='card-body'>
        <h3>{workout.exercise}</h3>
        <div className='sets-reps'>
          <p>Sets: {workout.sets}</p>
          <p>Reps: {workout.reps}</p>
        </div>
        <div className='card-date-icons'>
          <span className='card-date'>
            {formatDate(new Date(workout.createdAt))}
          </span>
          <div className='edit-trash-icon'>
            <PenSquareIcon className='edit' />
            <button
              className='delbtn'
              onClick={(e) => handleDelete(e, workout._id)}
            >
              <Trash2Icon className='trash' />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WorkoutCard;
