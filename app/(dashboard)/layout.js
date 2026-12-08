import { Suspense } from "react";
import Sidebar from "@/components/shared/Sidebar";
import Header from "@/components/shared/Header";
import ThemeProvider from "@/components/shared/ThemeProvider";
import StoreProvider from "@/store/StoreProvider";

export default function DashboardLayout({ children }) {
  return (
    <ThemeProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <Suspense fallback={null}>
              <StoreProvider>{children}</StoreProvider>
            </Suspense>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
