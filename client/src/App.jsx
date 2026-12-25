
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import TrackQueue from './pages/TrackQueue';
import Login from './pages/Login';
import Register from './pages/Register';

import ShopQR from './pages/ShopQR';
import PublicShop from './pages/PublicShop';
import PublicTrack from './pages/PublicTrack';

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Navbar />
        {children}
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Public customer routes - no login */}
        <Route path="/shop/:slug" element={<PublicShop />} />
        <Route path="/shop/:slug/track/:token" element={<PublicTrack />} />

        {/* Protected shopkeeper QR page */}
        <Route
          path="/my-shop"
          element={
            <ProtectedRoute>
              <Layout>
                <ShopQR />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/track"
          element={
            <ProtectedRoute>
              <Layout>
                <TrackQueue />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
