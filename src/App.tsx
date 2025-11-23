import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Comer from "./pages/Comer";
import Lojas from "./pages/Lojas";
import Servicos from "./pages/Servicos";
import Promocoes from "./pages/Promocoes";
import Eventos from "./pages/Eventos";
import AnunciarNegocio from "./pages/AnunciarNegocio";
import Login from "./pages/comerciante/Login";
import Dashboard from "./pages/comerciante/Dashboard";
import Negocio from "./pages/comerciante/Negocio";
import PromocoesManager from "./pages/comerciante/PromocoesManager";
import EventosManager from "./pages/comerciante/EventosManager";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/comer" element={<Comer />} />
              <Route path="/lojas" element={<Lojas />} />
              <Route path="/servicos" element={<Servicos />} />
              <Route path="/promocoes" element={<Promocoes />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/anunciar" element={<AnunciarNegocio />} />
              <Route path="/comerciante/login" element={<Login />} />
              <Route path="/comerciante/dashboard" element={<Dashboard />} />
              <Route path="/comerciante/negocio" element={<Negocio />} />
              <Route path="/comerciante/promocoes" element={<PromocoesManager />} />
              <Route path="/comerciante/eventos" element={<EventosManager />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
