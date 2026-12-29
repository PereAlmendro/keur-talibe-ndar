import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DonatePage } from './pages/DonatePage';
import { StaysPage } from './pages/StaysPage';
import { ContactPage } from './pages/ContactPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { PreviewDonorboxPage } from './pages/PreviewDonorboxPage';

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quienes-somos" element={<AboutPage />} />
            <Route path="/que-hacemos" element={<ProjectsPage />} />
            <Route path="/proyectos" element={<Navigate to="/que-hacemos" replace />} />
            <Route path="/asociate" element={<DonatePage />} />
            <Route path="/colabora" element={<Navigate to="/asociate" replace />} />
            <Route path="/estancias" element={<StaysPage />} />
            <Route path="/noticias" element={<NewsPage />} />
            <Route path="/noticias/:slug" element={<NewsDetailPage />} />
            <Route path="/novedades" element={<Navigate to="/noticias" replace />} />
            <Route path="/contacto" element={<ContactPage />} />
            {/* Ruta oculta de vista previa de Donorbox (noindex) */}
            <Route path="/preview-donorbox" element={<PreviewDonorboxPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
