import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // Landing page ("/")
  index("routes/home.tsx"),

  route("auth", "routes/auth.tsx", [route("login", "routes/auth/login.tsx")]),

  route("dashboard/:role", "routes/dashboard.tsx", [
    // Nested routes inside dashboard
    index("routes/dashboard/index.tsx"), // /dashboard/admin or /dashboard/student
    route("courses", "routes/dashboard/courses.tsx"), // /dashboard/admin/courses
    route("profile", "routes/dashboard/profile.tsx"), // /dashboard/admin/profile
    route("settings", "routes/dashboard/settings.tsx"), // /dashboard/student/settings
  ]),

  // Dashboard main page (could be role selector or after login)
  //   route("dashboard", "routes/dashboard.tsx", [
  //     index("routes/dashboard/index.tsx"),

  //     // Role-specific dashboards
  //     route("admin", "routes/dashboard/admin.tsx"),
  //     route("student", "routes/dashboard/student.tsx"),
  //     route("teacher", "routes/dashboard/teacher.tsx"),
  //   ]),

  // Login routes per role
  //   route("login", "routes/login/index.tsx", [
  //     // route("admin", "routes/login/admin.tsx"),
  //     // route("student", "routes/login/student.tsx"),
  //     // route("teacher", "routes/login/teacher.tsx"),
  //   ]),
] satisfies RouteConfig;
