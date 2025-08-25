import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-educore-light dark:bg-educore-dark flex items-center justify-center">
      <div className="w-full max-w-md p-8">
        <Outlet />
      </div>
    </div>
  );
}
