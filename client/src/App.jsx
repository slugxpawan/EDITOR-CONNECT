import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import JobDetails from "./pages/JobDetails";
import PostJob from "./pages/PostJob";
import EditJob from "./pages/EditJob";
import MyApplications from "./pages/MyApplications";
import MyJobs from "./pages/Myjobs";
import Applications from "./pages/Applications";
import SavedJobs from "./pages/SavedJob";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Navbar from "./components/Navbar";
import AnimatedBackground from "./components/AnimatedBackground";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="*" element={<NotFound />} />

        <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
    path="/my-applications"
    element={
        <ProtectedRoute>
            <MyApplications />
        </ProtectedRoute>
    }
/>

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          }
        />

        <Route
        path="/applications/:jobId"
        element={
            <ProtectedRoute>
                <Applications />
            </ProtectedRoute>
        }
        />

        <Route
          path="/my-jobs"
          element={
            <ProtectedRoute>
              <MyJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/post-job"
          element={
            <ProtectedRoute>
              <PostJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-job/:id"
          element={
            <ProtectedRoute>
              <EditJob />
            </ProtectedRoute>
          }
        />

        <Route
  path="/saved-jobs"
  element={
    <ProtectedRoute>
      <SavedJobs />
    </ProtectedRoute>
  }
/>
<Route path="/notifications" element={<Notifications />} />



        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
