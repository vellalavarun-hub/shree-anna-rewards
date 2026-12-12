import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useOutletContext } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import AdminShell from './pages/admin/AdminShell';
import CustomerHistory from './pages/customer/CustomerHistory';
import CustomerHome from './pages/customer/CustomerHome';
import CustomerMenu from './pages/customer/CustomerMenu';
import CustomerOffers from './pages/customer/CustomerOffers';
import CustomerShell from './pages/customer/CustomerShell';

function HomeRoute() {
  const ctx = useOutletContext();
  return <CustomerHome {...ctx} />;
}

function MenuRoute() {
  const ctx = useOutletContext();
  return <CustomerMenu {...ctx} />;
}

function OffersRoute() {
  const ctx = useOutletContext();
  return <CustomerOffers {...ctx} />;
}

function HistoryRoute() {
  const ctx = useOutletContext();
  return <CustomerHistory {...ctx} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CustomerShell />}>
            <Route index element={<HomeRoute />} />
            <Route path="menu" element={<MenuRoute />} />
            <Route path="offers" element={<OffersRoute />} />
            <Route path="history" element={<HistoryRoute />} />
          </Route>
          <Route path="/admin" element={<AdminShell />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
