
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../home/home';

const MainRoute = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>}/>
    </Routes>
    </BrowserRouter>
  );
};

export default MainRoute;