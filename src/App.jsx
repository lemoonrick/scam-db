import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ScamsPage from './pages/ScamsPage';
import ScamDetailPage from './pages/ScamDetailPage';
import ReportsPage from './pages/ReportsPage';
import SubmitPage from './pages/SubmitPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="scams" element={<ScamsPage />} />
          <Route path="scams/:slug" element={<ScamDetailPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="submit" element={<SubmitPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
