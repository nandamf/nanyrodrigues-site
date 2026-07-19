import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from '@/components/ui/ScrolloTop';
import RequireAdmin from '@/components/ui/RequireAdmin';
import { CartProvider } from '@/lib/CartContext';
import { AuthProvider } from '@/lib/AuthContext';
import Layout from '@/components/store/Layout';
import Home from '@/pages/Home';
import Terapias from '@/pages/Terapias';
import Danca from '@/pages/Danca';
import Loja from '@/pages/Loja';
import Product from '@/pages/Product';
import Finalizar from '@/pages/Finalizar';
import PedidoConfirmacao from '@/pages/PedidoConfirmacao';
import Contato from '@/pages/Contato';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import Login from '@/pages/Login';
import Admin from '@/pages/Admin';

const AppRoutes = () => (
  <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/terapias" element={<Terapias />} />
        <Route path="/danca" element={<Danca />} />
        <Route path="/loja" element={<Loja />} />
        <Route path="/loja/:id" element={<Product />} />
        <Route path="/finalizar" element={<Finalizar />} />
        <Route path="/pedido/:orderId" element={<PedidoConfirmacao />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
  </Routes>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App