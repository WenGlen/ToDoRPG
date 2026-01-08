import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from './routes/ProtectedRoute';
import Layout from './components/layouts/Layout';
import Login from './components/pages/Login';
import Dashboard from './components/pages/Dashboard';

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login />} />

        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* 不存在路徑 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </>
  )
}

export default App
