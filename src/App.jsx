import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import AuthLayout from './layouts/AuthLayout/AuthLayout';
import KitchenLayout from './layouts/KitchenLayout/KitchenLayout';
import AdminLayout from './layouts/AdminLayout/AdminLayout';
import LoginPage from './features/auth/pages/LoginPage';
import MenuPage from './pages/Menu/MenuPage';
import RegisterPage from './pages/Register/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import KitchenSuggestionsPage from './features/suggestions/pages/KitchenSuggestionsPage';

const Takeaway = () => <h1>Takeaway Offers</h1>;

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<MenuPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/takeaway" element={<Takeaway />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
      </Route>

      <Route path="kitchen" element={<KitchenLayout />}>
        <Route index element={<MenuPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="suggestions" element={<KitchenSuggestionsPage />} />
        {/* <Route path="inspiration" element={<InspirationPage />} /> */}
        {/* <Route path="requests" element={<IngredientRequestsPage />} /> */}
        {/* <Route path="profile" element={<ProfilePage />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
