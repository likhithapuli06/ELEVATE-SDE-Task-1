import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import RequestCertificate from './pages/RequestCertificate';
import TrackApplication from './pages/TrackApplication';
import VerifyCertificate from './pages/VerifyCertificate';
import AdminLogin from './pages/AdminLogin';
import Applications from './pages/Applications';
import Certificates from './pages/Certificates';
import { initializeStorage, isAdminAuthenticated } from './data/dummyData';

function ProtectedAdminRoute({ children }) {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default function App() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <BrowserRouter>
      <div className="cv-bg-canvas flex min-h-screen flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/request" element={<RequestCertificate />} />
            <Route path="/track" element={<TrackApplication />} />
            <Route path="/verify" element={<VerifyCertificate />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin/applications"
              element={
                <ProtectedAdminRoute>
                  <Applications />
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/certificates"
              element={
                <ProtectedAdminRoute>
                  <Certificates />
                </ProtectedAdminRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
