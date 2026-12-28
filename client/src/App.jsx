import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { ProtectedRoute, PublicOnlyRoute } from './routes/AuthRoutes.jsx';

export const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#FFFFFF',
            color: '#101828',
            border: '1px solid #E4E7EC',
            borderRadius: '12px',
            boxShadow: '0 10px 28px -6px rgba(16, 24, 40, 0.12)',
            fontSize: '14px',
            fontWeight: 500,
          },
        }}
      />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
