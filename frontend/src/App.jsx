import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import DetailPage from './pages/DetailPage';
import './index.css';

const App = () => {
  return (
    <div className='app-background'>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} />
        <Route path='/workout/:id' element={<DetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
