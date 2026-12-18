import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, lazy, Suspense } from "react";

import DashboardLayout from "./components/common/DashboardLayout";
import { loginSuccess } from "./redux/slices/authSlice";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/common/Footer";
import NavbarLanding from "./components/common/NavbarLanding";
import PageLoader from "./components/common/PageLoader";
import { canSeeApplications } from "./utils/roles";
import { AuthProvider } from "./context/AuthContext";
import { usesCorporatorHome, isPlainCorporator } from "./utils/corporatorRole";

// ⚡ Lazy loading — प्रत्येक page चा code फक्त तो page उघडल्यावरच download होतो.
//    पहिला load खूप हलका होतो. UI / functionality मध्ये काहीही बदल नाही.
const pageImports = {
  Login:                   () => import("./pages/Login"),
  CitizenLogin:            () => import("./pages/CitizenLogin"),
  PortalSelect:            () => import("./pages/PortalSelect"),
  Registration:            () => import("./pages/Registration"),
  Dashboard:               () => import("./pages/Dashboard"),
  CorporatorHome:          () => import("./pages/CorporatorHome"),
  AllApplication:          () => import("./pages/Allapplication"),
  Users:                   () => import("./pages/Users"),
  Corporators:             () => import("./pages/Corporators"),
  Availability:            () => import("./pages/Availability"),
  ApplicationCitizens:     () => import("./pages/ApplicationCitizens"),
  JansanwadAppform:        () => import("./pages/JansanwadAppform"),
  Meetings:                () => import("./pages/Meetings"),
  SpecificMeetingSubjects: () => import("./pages/SpecificMeetingSubjects"),
  SubjectActivityLog:      () => import("./pages/SubjectActivityLog"),
  Home:                    () => import("./pages/Home"),
  BookAppointment:         () => import("./pages/BookAppointment"),
  Myappointments:          () => import("./pages/Myappointments"),
  CitizenRegistration:     () => import("./pages/CitizenRegistration"),
};

const Login                   = lazy(pageImports.Login);
const CitizenLogin            = lazy(pageImports.CitizenLogin);
const PortalSelect            = lazy(pageImports.PortalSelect);
const Registration            = lazy(pageImports.Registration);
const Dashboard               = lazy(pageImports.Dashboard);
const CorporatorHome          = lazy(pageImports.CorporatorHome);
const AllApplication          = lazy(pageImports.AllApplication);
const Users                   = lazy(pageImports.Users);
const Corporators             = lazy(pageImports.Corporators);
const Availability            = lazy(pageImports.Availability);
const ApplicationCitizens     = lazy(pageImports.ApplicationCitizens);
const JansanwadAppform        = lazy(pageImports.JansanwadAppform);
const Meetings                = lazy(pageImports.Meetings);
const SpecificMeetingSubjects = lazy(pageImports.SpecificMeetingSubjects);
const SubjectActivityLog      = lazy(pageImports.SubjectActivityLog);
const Home                    = lazy(pageImports.Home);
const BookAppointment         = lazy(pageImports.BookAppointment);
const Myappointments          = lazy(pageImports.Myappointments);
const CitizenRegistration     = lazy(pageImports.CitizenRegistration);

// पहिला page दिसल्यानंतर browser मोकळा असताना बाकी pages background मध्ये
// आधीच load करून ठेवतो — त्यामुळे page बदलताना कोणताही delay येत नाही.
function usePrefetchPages() {
  useEffect(() => {
    // Dev (npm run dev) मध्ये prefetch बंद — नाहीतर Vite सगळे pages एकदम compile करतो
    // आणि पहिला page उशिरा उघडतो. Production build मध्येच prefetch चालेल.
    if (!import.meta.env.PROD) return;
    const load = () => Object.values(pageImports).forEach((fn) => fn().catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(load, { timeout: 4000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(load, 2500);
    return () => clearTimeout(t);
  }, []);
}

function CitizenProtectedRoute({ children }) {
  const citizen = localStorage.getItem("citizenUser");
  return citizen ? children : <Navigate to="/citizen-login" replace />;
}

// ✅ Mayor / Dy. Mayor / Corporator ने थेट URL टाकला तरी Applications उघडत नाही → Dashboard
function ApplicationsRoute({ children }) {
  const { user } = useSelector((state) => state.auth);
  return canSeeApplications(user) ? children : <Navigate to="/dashboard" replace />;
}

function ProtectedRoute() {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const storedUser = localStorage.getItem("authUser");

  if (isLoggedIn || storedUser) return <DashboardLayout />;
  return <Navigate to="/login" replace />;
}

// ✅ Corporator ने /dashboard उघडले तरी Home Page वर जाईल
function DashboardRoute() {
  const { user } = useSelector((state) => state.auth);
  return usesCorporatorHome(user) ? <Navigate to="/corporatorhome" replace /> : <Dashboard />;
}

// ✅ नगरसेवक (Corporator) ला Subject Activity Log नाही — URL टाकला तरी त्या सभेच्या Subjects page वर परत
//    Mayor / Dy. Mayor / Meeting Department / बाकी roles ला log आधीसारखाच दिसतो
function SubjectLogRoute({ children }) {
  const { user } = useSelector((state) => state.auth);
  const { meetingId } = useParams();
  return isPlainCorporator(user) ? <Navigate to={`/proceedingsmeeting/${meetingId}`} replace /> : children;
}

// ✅ /corporatorhome फक्त corporator साठी
function CorporatorRoute({ children }) {
  const { user } = useSelector((state) => state.auth);
  if (!user && !localStorage.getItem("authUser")) return <Navigate to="/login" replace />;
  return usesCorporatorHome(user) ? <AuthProvider>{children}</AuthProvider> : <Navigate to="/dashboard" replace />;
}

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) dispatch(loginSuccess(JSON.parse(storedUser)));
  }, [dispatch]);

  usePrefetchPages();

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000}
        hideProgressBar={false} closeOnClick pauseOnHover draggable />

      <Suspense fallback={<PageLoader fullScreen />}>
      <Routes>
        <Route path="/"              element={<><NavbarLanding /><Home /><Footer /></>} />
        <Route path="/home"          element={<><NavbarLanding /><Home /><Footer /></>} />

        <Route path="/login" element={<><NavbarLanding /><PortalSelect /><Footer /></>} />


        {/* <Route path="/login"         element={<PortalSelect />} /> */}
        {/* <Route path="/admin-login"   element={<Login />} /> */}
        <Route path="/admin-login" element={<><NavbarLanding /><Login /><Footer /></>} />

       <Route path="/citizen-login" element={<><NavbarLanding /><CitizenLogin /><Footer /></>} />

       <Route path="/citizen-registration" element={<><NavbarLanding /><CitizenRegistration /><Footer /></>} />

        {/* <Route path="/citizen-login" element={<CitizenLogin />} /> */}
        <Route path="/register"      element={<Registration />} />

        {/* ── Citizen Routes ── */}
      {/* ── Citizen Routes ── */}
<Route path="/book-appointment" element={
  <CitizenProtectedRoute>
    <><NavbarLanding /><BookAppointment /><Footer /></>
  </CitizenProtectedRoute>
} />
<Route path="/my-appointments" element={
  <CitizenProtectedRoute>
    <><NavbarLanding /><Myappointments /><Footer /></>
  </CitizenProtectedRoute>
} />

        {/* ── Corporator Home (स्वतःचा layout) ── */}
        <Route path="/corporatorhome" element={<CorporatorRoute><CorporatorHome /></CorporatorRoute>} />

        {/* ── Admin Routes ── */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard"                     element={<DashboardRoute />} />
          <Route path="/meetings"                      element={<Meetings />} />
          <Route path="/meetingsubjects"               element={<SpecificMeetingSubjects />} />
          <Route path="/proceedingsmeeting/:meetingId" element={<SpecificMeetingSubjects />} />
          <Route path="/proceedingsmeeting"            element={<SpecificMeetingSubjects />} />
          <Route path="/subjectactivitylog/:meetingId/:subjectId" element={<SubjectLogRoute><SubjectActivityLog /></SubjectLogRoute>} />
          <Route path="/allapplication"                element={<ApplicationsRoute><AllApplication /></ApplicationsRoute>} />
          <Route path="/allapplicationcitizens"        element={<ApplicationCitizens />} />
          <Route path="/availability"                  element={<Availability />} />
          {/* <Route path="/revenue-allocation-disburse"   element={<RevenueAllocationDisburseAmount />} /> */}
          <Route path="/Jansanwadappform"              element={<JansanwadAppform />} />
          <Route path="/users"                         element={<Users />} />
          <Route path="/corporators"                   element={<Corporators />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </>
  );
}