import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext';
import RequireAuth from '../auth/RequireAuth';
import AdminLayout from '../layout/AdminLayout';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import ProjectsList from '../pages/projects/ProjectsList';
import ProjectForm from '../pages/projects/ProjectForm';
import ProductsList from '../pages/products/ProductsList';
import ProductForm from '../pages/products/ProductForm';
import NewsList from '../pages/news/NewsList';
import NewsForm from '../pages/news/NewsForm';
import MessagesList from '../pages/messages/MessagesList';

export default function AdminRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<ProjectsList />} />
          <Route path="projects/new" element={<ProjectForm />} />
          <Route path="projects/:id" element={<ProjectForm />} />
          <Route path="products" element={<ProductsList />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id" element={<ProductForm />} />
          <Route path="news" element={<NewsList />} />
          <Route path="news/new" element={<NewsForm />} />
          <Route path="news/:id" element={<NewsForm />} />
          <Route path="messages" element={<MessagesList />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
