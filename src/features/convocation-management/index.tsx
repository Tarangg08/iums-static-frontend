import { Navigate, Route, Routes } from 'react-router-dom';
import AdminRoutes from './admin';
import StudentRoutes from './student';

export default function ConvocationManagementRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to="/home/sub-menu/convocation-management" replace />
        }
      />
      <Route
        path="admin"
        element={<Navigate to="/home/sub-menu/convocation-admin" replace />}
      />
      <Route path="admin/*" element={<AdminRoutes />} />
      <Route
        path="student"
        element={<Navigate to="/home/sub-menu/convocation-student" replace />}
      />
      <Route path="student/*" element={<StudentRoutes />} />
      <Route
        path="*"
        element={
          <Navigate to="/home/sub-menu/convocation-management" replace />
        }
      />
    </Routes>
  );
}
