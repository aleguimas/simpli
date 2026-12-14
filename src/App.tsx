import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ServicePage from "./pages/ServicePage";
import Diagnostico from "./pages/Diagnostico";
import DiagnosticReport from "./pages/DiagnosticReport";
import AgentesIA from "./pages/AgentesIA";
import DesenvolvimentoWeb from "./pages/DesenvolvimentoWeb";
import TrafegoPago from "./pages/TrafegoPago";
import ConsultoriaDigital from "./pages/ConsultoriaDigital";
import SimpliAgent from "./pages/SimpliAgent";
import SimpliCRM from "./pages/SimpliCRM";
import CrmMaterialConstrucao from "./pages/CrmMaterialConstrucao";
import SimpliEstoque from "./pages/SimpliEstoque";
import Conteudo from "./pages/Conteudo";
import ConteudoPost from "./pages/ConteudoPost";
import Cases from "./pages/Cases";
import AIAcademy from "./pages/AIAcademy";
import EdicaoVideoIA from "./pages/EdicaoVideoIA";
import ScrollToTop from "./components/ScrollToTop";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import { GoogleTagManager } from "./components/GoogleTagManager";

const STUDIO_URL = "https://simpli-cms.sanity.studio";

const StudioRedirect = () => {
  if (typeof window !== "undefined") {
    window.location.replace(STUDIO_URL);
  }
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <GoogleTagManager />
        <GoogleAnalytics />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/diagnostico/resultado" element={<DiagnosticReport />} />
          <Route path="/servicos/desenvolvimento-web" element={<DesenvolvimentoWeb />} />
          <Route path="/servicos/agentes-de-ia" element={<AgentesIA />} />
          <Route path="/servicos/trafego-pago" element={<TrafegoPago />} />
          <Route path="/servicos/consultoria-digital" element={<ConsultoriaDigital />} />
          <Route path="/servicos/:slug" element={<ServicePage />} />
          <Route path="/solucoes/simpli-agent" element={<SimpliAgent />} />
          <Route path="/solucoes/simpli-crm" element={<SimpliCRM />} />
          <Route path="/solucoes/simpli-crm/material-de-construcao" element={<CrmMaterialConstrucao />} />
          <Route path="/solucoes/simpli-estoque" element={<SimpliEstoque />} />
          <Route path="/conteudo" element={<Conteudo />} />
          <Route path="/conteudo/:slug" element={<ConteudoPost />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/ai-academy" element={<AIAcademy />} />
          <Route path="/edicao-de-video-com-ia" element={<EdicaoVideoIA />} />
          <Route path="/studio" element={<StudioRedirect />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;