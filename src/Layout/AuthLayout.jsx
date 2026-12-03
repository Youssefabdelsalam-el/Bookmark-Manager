import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-bg-primary font-sans flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
      <div className="w-full flex flex-col items-center">
        <Outlet />
      </div>
    </main>
  );
}