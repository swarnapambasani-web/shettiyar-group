import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';

const AdminGallery = lazy(() =>
  import('./pages/AdminGallery').then((m) => ({ default: m.AdminGallery }))
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div
            className="section section--black"
            style={{ minHeight: '100svh', display: 'grid', placeItems: 'center' }}
          >
            <span className="eyebrow">Loading</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminGallery />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
