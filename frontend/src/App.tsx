import { BrowserRouter, Route, Routes } from 'react-router';
import { Layout } from './components/layout/Layout';
import { HotelsPage } from './pages/HotelsPage';
import { HotelFormPage } from './pages/HotelFormPage';
import { HotelDetailPage } from './pages/HotelDetailPage';

/** Rutas de la aplicación. */
export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HotelsPage />} />
          <Route path="/hotels/new" element={<HotelFormPage />} />
          <Route path="/hotels/:id/edit" element={<HotelFormPage />} />
          <Route path="/hotels/:id" element={<HotelDetailPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}