import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import GoogleAnalytics from "@/components/GoogleAnalytics.tsx";
import VisitorTracker from "@/components/VisitorTracker";
import AdminVisitors from "@/pages/AdminVisitors";

import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SubmitTestimonial from "./pages/SubmitTestimonial.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import AdminTestimonials from "./pages/AdminTestimonials.tsx";
import AdminLayout from "./components/admin/AdminLayout";
import AdminSubscribers from "./pages/AdminSubscribers";
import AdminContent from "./pages/AdminContent";
import AdminOverview from "./pages/AdminOverview";
import AdminDiagnoses from "./pages/AdminDiagnoses";
import AdminErrors from "./pages/AdminErrors";
import MobileFarmerNav from "./components/MobileFarmerNav";
import OAuthConsent from "./pages/OAuthConsent.tsx";
import Trainings from "./pages/Trainings.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import CropDoctor from "./pages/CropDoctor.tsx";
import FarmerAuth from "./pages/FarmerAuth.tsx";
import FarmerDashboard from "./pages/FarmerDashboard.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import { FarmerLangProvider } from "@/lib/farmerI18n";
import CookieConsent from "@/components/CookieConsent.tsx";
import ScrollToHash from "@/components/ScrollToHash.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <FarmerLangProvider>
      <BrowserRouter>
        <GoogleAnalytics />
        <VisitorTracker />
        <ScrollToHash />
        <Routes>

          <Route path="/" element={<Index />} />
          <Route path="/testimonial" element={<SubmitTestimonial />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<AdminOverview />} />
            <Route path="visitors" element={<AdminVisitors />} />
            <Route path="diagnoses" element={<AdminDiagnoses />} />
            <Route path="errors" element={<AdminErrors />} />
            <Route path="subscribers" element={<AdminSubscribers />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="content" element={<AdminContent />} />
          </Route>
          <Route path="/trainings" element={<Trainings />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/crop-doctor" element={<CropDoctor />} />
          <Route path="/farmer/login" element={<FarmerAuth />} />
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieConsent />
        <MobileFarmerNav />
      </BrowserRouter>
      </FarmerLangProvider>
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
