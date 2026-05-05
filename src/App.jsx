import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import Login from './components/Login/Login';
import Menu from './components/Menu/Menu';
import RegisterPage from './pages/Register/RegisterPage';
import Dashboard from './components/Dashboard/Dashboard'

const Takeaway = () => <h1>Takeaway Offers</h1>;


function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Menu />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/takeaway" element={<Takeaway />} />
        
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}


export default App;
