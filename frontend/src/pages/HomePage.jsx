import Navbar from '../components/Navbar';
import RateLimitedUI from '../components/RateLimitedUI';
import '../index.css';
import { useEffect, useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import WorkoutCard from '../components/WorkoutCard';
import WorkoutsNotFound from '../components/WorkoutsNotFound';

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const res = await api.get('/workouts');
        setWorkouts(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error('Error fetching workouts:', error);
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error('Failed to load workouts.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  // Exclusive conditional rendering
  let content;
  if (loading) {
    content = <div className='loading-ui'>Loading Workouts...</div>;
  } else if (isRateLimited) {
    content = <RateLimitedUI />;
  } else if (workouts.length === 0) {
    content = <WorkoutsNotFound />;
  } else {
    content = (
      <div className='workouts-data'>
        {workouts.map((workout) => (
          <WorkoutCard
            key={workout._id}
            workout={workout}
            setWorkouts={setWorkouts}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      {content}
    </div>
  );
};

export default HomePage;
