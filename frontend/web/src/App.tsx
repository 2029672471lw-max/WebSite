import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import CertificatesPage from './pages/CertificatesPage';
import GrowingPage from './pages/GrowingPage';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import NotFoundPage from './pages/NotFoundPage';
import ProductsPage from './pages/ProductsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/growing" element={<GrowingPage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
        <Route path="/news" element={<NewsPage />} />
        {/* 原站 contact.html 是一条 meta refresh 跳到 index.html#contact 的空页 */}
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
