import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Index from "./pages/Index";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Offline from "./pages/Offline";
import Profile from "./pages/Profile";
import Certificates from "./pages/Certificates";
import CertificateDetailPage from "./pages/CertificateDetail";
import CourseComments from "./pages/CourseComments";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPasswordSent from "./pages/ResetPasswordSent";
import ManageAccount from "./pages/ManageAccount";
import OfflineSettings from "./pages/OfflineSettings";
import LanguagePreference from "./pages/LanguagePreference";
import OfflinePreferences from "./pages/OfflinePreferences";
import NotFound from "./pages/NotFound";
import AboutSeaverse from "./pages/AboutSeaverse";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NeedHelp from "./pages/NeedHelp";
import Faq from "./pages/Faq";
import Notifications from "./pages/Notifications";
import PendingApproval from "./pages/PendingApproval";
import NoConnection from "./components/NoConnection";
import { DownloadProvider, useDownload } from "./contexts/DownloadContext";
import { NetworkProvider, useNetwork } from "./contexts/NetworkContext";
import { ActiveVideoProvider } from "./contexts/ActiveVideoContext";
import AiChatWidget from "./components/AiChatWidget";

const ConditionalAiChat = () => {
  const { pathname } = useLocation();
  const { isOnline } = useNetwork();
  if (!isOnline) return null;
  if (["/login", "/signup", "/forgot-password", "/reset-password-sent", "/reset-password", "/need-help", "/pending-approval"].includes(pathname)) return null;
  return <AiChatWidget />;
};

/** Routes that are accessible when offline */
const OFFLINE_ALLOWED = ["/", "/courses", "/offline", "/login", "/course/"];

const OfflineGuard = ({ children }: { children: React.ReactNode }) => {
  const { isOnline } = useNetwork();
  const { pathname } = useLocation();
  const { downloadedCourses } = useDownload();

  if (!isOnline) {
    // Allow downloaded courses to be accessed offline
    const courseMatch = pathname.match(/^\/course\/(\d+)$/);
    if (courseMatch && downloadedCourses.has(Number(courseMatch[1]))) {
      return <>{children}</>;
    }

    if (!OFFLINE_ALLOWED.some(p => pathname.startsWith(p))) {
      return <NoConnection />;
    }
  }

  return <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <NetworkProvider>
        <ActiveVideoProvider>
        <DownloadProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/pending-approval" element={<PendingApproval />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/offline" element={<Offline />} />
              <Route path="/" element={<OfflineGuard><Index /></OfflineGuard>} />
              <Route path="/course/:id" element={<OfflineGuard><CourseDetail /></OfflineGuard>} />
              <Route path="/course/:id/comments" element={<OfflineGuard><CourseComments /></OfflineGuard>} />
              <Route path="/profile" element={<OfflineGuard><Profile /></OfflineGuard>} />
              <Route path="/profile/edit" element={<OfflineGuard><EditProfile /></OfflineGuard>} />
              <Route path="/change-password" element={<OfflineGuard><ChangePassword /></OfflineGuard>} />
              <Route path="/forgot-password" element={<OfflineGuard><ForgotPassword /></OfflineGuard>} />
              <Route path="/reset-password-sent" element={<OfflineGuard><ResetPasswordSent /></OfflineGuard>} />
              <Route path="/reset-password" element={<OfflineGuard><ResetPassword /></OfflineGuard>} />
              <Route path="/manage-account" element={<OfflineGuard><ManageAccount /></OfflineGuard>} />
              <Route path="/offline-settings" element={<OfflineGuard><OfflineSettings /></OfflineGuard>} />
              <Route path="/offline-preferences" element={<OfflineGuard><OfflinePreferences /></OfflineGuard>} />
              <Route path="/language-preference" element={<OfflineGuard><LanguagePreference /></OfflineGuard>} />
              <Route path="/certificates" element={<OfflineGuard><Certificates /></OfflineGuard>} />
              <Route path="/certificate/:slug" element={<OfflineGuard><CertificateDetailPage /></OfflineGuard>} />
              <Route path="/notifications" element={<OfflineGuard><Notifications /></OfflineGuard>} />
              <Route path="/need-help" element={<NeedHelp />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/about" element={<AboutSeaverse />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ConditionalAiChat />
          </BrowserRouter>
        </DownloadProvider>
        </ActiveVideoProvider>
      </NetworkProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
