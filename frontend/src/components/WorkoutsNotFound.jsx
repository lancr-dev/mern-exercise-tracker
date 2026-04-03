import '../index.css';
import { Link } from 'react-router';

const WorkoutsNotFound = () => {
  return (
    <div className='notFound-main'>
      <div className='not-found-container'>
        <h1>No Workouts Yet</h1>
        <p className='not-found-text'>
          Ready to organize your exercise? <br /> Create your first workout to
          get started on your fitness journey
        </p>
        <Link to={'/create'}>
          <button>
            <p>Create Workout Now!</p>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default WorkoutsNotFound;
