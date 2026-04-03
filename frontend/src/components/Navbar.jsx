import '../index.css';
import { Link } from 'react-router';
import { PlusIcon } from 'lucide-react';

const Navbar = () => {
  return (
    <header>
      <div className='navbar-container'>
        <div className='logo'>
          <h1>MERN Fit</h1>
        </div>
        <div className='create-container'>
          <Link className='create-btn' to={'/create'}>
            <p>Create</p>
            <PlusIcon />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
