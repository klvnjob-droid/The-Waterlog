import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';

// Main Pages
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Drivers from './pages/Drivers';
import Payments from './pages/Payments';
import FinancialDashboard from './pages/FinancialDashboard';
import Expenses from './pages/Expenses';
import SMSDashboard from './pages/SMSDashboard';
import GPSDashboard from './pages/GPSDashboard';
import CustomerPortal from './pages/Portal';

// Existing Pages
import Tasks from './pages/Tasks';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import Projects from './pages/Projects';
import Team from './pages/Team';
import Departments from './pages/Departments';
import Announcements from './pages/Announcements';
import Documents from './pages/Documents';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Customer Portal - Public */}
          <Route path="/portal" element={<CustomerPortal />} />

          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/customers" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Customers /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/products" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Products /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute allowedRoles={['admin', 'manager', 'driver']}>
              <Layout><Orders /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/drivers" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Drivers /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/payments" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Payments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/financial" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><FinancialDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/expenses" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Expenses /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/sms" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><SMSDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/gps" element={
            <ProtectedRoute allowedRoles={['admin', 'manager', 'driver']}>
              <Layout><GPSDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/projects" element={
            <ProtectedRoute>
              <Layout><Projects /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/tasks" element={
            <ProtectedRoute>
              <Layout><Tasks /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/goals" element={
            <ProtectedRoute>
              <Layout><Goals /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute allowedRoles={['admin', 'manager']}>
              <Layout><Analytics /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/team" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><Team /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/departments" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><Departments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/announcements" element={
            <ProtectedRoute>
              <Layout><Announcements /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/documents" element={
            <ProtectedRoute>
              <Layout><Documents /></Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;