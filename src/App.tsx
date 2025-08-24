import React from "react";
import { AppProvider, useApp } from "./contexts/AppContext";
import { AuthPage } from "./components/AuthPage";
import { SelectPathPage } from "./components/SelectPathPage";
import { LoadingScreen } from "./components/LoadingScreen";
import { DashboardPage } from "./components/DashboardPage";
import { RoadmapPage } from "./components/RoadmapPage";
import { LessonPage } from "./components/LessonPage";
import { ProfilePage } from "./components/ProfilePage";
import { PlatformOwnerDashboard } from "./components/PlatformOwnerDashboard";
import { TenantAdminDashboard } from "./components/TenantAdminDashboard";
import { CourseManagementPage } from "./components/CourseManagementPage";
import { TenantManagementPage } from "./components/TenantManagementPage";
import { AppLayout } from "./components/AppLayout";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const { state } = useApp();

  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case "auth":
        return <AuthPage />;
      case "select-path":
        return <SelectPathPage />;
      case "loading":
        return <LoadingScreen />;
      case "dashboard":
        return <DashboardPage />;
      case "owner-dashboard":
        return <PlatformOwnerDashboard />;
      case "tenant-dashboard":
        return <TenantAdminDashboard />;
      case "course-management":
        return <CourseManagementPage />;
      case "tenant-management":
        return <TenantManagementPage />;
      case "roadmap":
        return <RoadmapPage />;
      case "lesson":
        return <LessonPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <AuthPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fbff] to-[#eef1f8]">
      <AppLayout>
        {renderCurrentPage()}
      </AppLayout>
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;