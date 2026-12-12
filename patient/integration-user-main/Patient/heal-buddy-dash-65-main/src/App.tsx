import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Layout } from "@/components/Layout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import MyAccount from "./pages/MyAccount";
import Records from "./pages/Records";
import MedicineAvailability from "./pages/MedicineAvailability";
import DoctorAppointment from "./pages/DoctorAppointment";
import Flashcards from "./pages/Flashcards";
import AISymptomChecker from "./pages/AISymptomChecker";
import NotFound from "./pages/NotFound";
import VideoConsultation from "./pages/VideoConsultation";
const queryClient = new QueryClient();

function AppContent() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/account" element={<MyAccount />} />
        <Route path="/records" element={<Records />} />
        <Route path="/medicine" element={<MedicineAvailability />} />
        <Route path="/appointments" element={<DoctorAppointment />} />
        <Route path="/ai-symptom-checker" element={<AISymptomChecker />} />
        <Route path="/flashcards" element={<Flashcards />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
        <Route
  path="/video-consultation/:appointmentId"
  element={<VideoConsultation />}
/>
      </Routes>
    </Layout>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <LanguageProvider>
          <BrowserRouter basename="/patient">
            <AppContent />
          </BrowserRouter>
        </LanguageProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
