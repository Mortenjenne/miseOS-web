import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import LoginPage from './pages/Login/LoginPage';
import Menu from './components/Menu/Menu';
import RegisterPage from './pages/Register/RegisterPage';
import Dashboard from './components/Dashboard/Dashboard';
import AuthLayout from './layouts/AuthLayout/AuthLayout';

const Takeaway = () => <h1>Takeaway Offers</h1>;

function App() {
  return (
    <Routes>

      <Route element={<PublicLayout />}>
        <Route index element={<Menu />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/takeaway" element={<Takeaway />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path='login' element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

    </Routes>
  );
}

export default App;
