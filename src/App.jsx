import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from '@/components/ui/ScrolloTop';
import { CartProvider } from '@/lib/CartContext';
import Layout from '@/components/store/Layout';
import Home from '@/pages/Home';
import Terapias from '@/pages/Terapias';
import Danca from '@/pages/Danca';
import Loja from '@/pages/Loja';
import Product from '@/pages/Product';
import Contato from '@/pages/Contato';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
 
const AppRoutes = () => (
  <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/terapias" element={<Terapias />} />
        <Route path="/danca" element={<Danca />} />
        <Route path="/loja" element={<Loja />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
  </Routes>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <AppRoutes />
      </Router>
    </CartProvider>
  )
}

export default App