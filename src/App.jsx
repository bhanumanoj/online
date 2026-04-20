import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    
      <BrowserRouter>
      <AuthProvider>
          <nav> <Link to="/register">Register</Link></nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={
            <ProtectedRoute role="ROLE_ADMIN">
              <div style={{ padding: '1rem' }}>
                <h2>Admin page</h2>
                <p>Only admins can access</p>
              </div>
            </ProtectedRoute>
          } />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
  );
}