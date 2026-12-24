import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import EmployeeDirectory from "./pages/EmployeeDirectory";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeForm from "./components/employees/EmployeeForm";
import Departments from "./pages/Departments";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import ActivityLogs from "./pages/ActivityLogs";
import NotFound from "./pages/NotFound";
import AdminProfile from "./pages/AdminProfile";
import Onboarding from "./pages/Onboarding";
import OnboardingDetails from "./pages/OnboardingDetails";

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<EmployeeDirectory />} />
        <Route path="/employees/new" element={<EmployeeForm />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/employees/:id/edit" element={<EmployeeForm />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/activities" element={<ActivityLogs />} />
        <Route path="/profile" element={<AdminProfile />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/onboarding/:employeeId" element={<OnboardingDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  );
}
