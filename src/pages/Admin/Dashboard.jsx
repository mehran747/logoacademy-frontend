// src/pages/Admin/Dashboard.jsx
import { Routes, Route } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import CoursesManagement from './CoursesManagement';
import CourseForm from './CourseForm'; 
import UsersManagement from './UsersManagement';
import EnrollmentsManagement from './EnrollmentsManagement';
import UserForm from './UserForm';

const AdminDashboard = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<CoursesManagement />} />
        <Route path="courses" element={<CoursesManagement />} />
        <Route path="courses/new" element={<CourseForm />} />
        <Route path="courses/edit/:id" element={<CourseForm />} />
        <Route path="users" element={<UsersManagement />} />
        <Route path="users/edit/:id" element={<UserForm />} />
        <Route path="enrollments" element={<EnrollmentsManagement />} />
      </Route>
    </Routes>
  );
};

export default AdminDashboard;