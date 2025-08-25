import { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  isAuthenticated: boolean;
  login: (
    userRole?: "admin" | "student" | "teacher",
    id?: string,
    userEmail?: string
  ) => void;
  logout: () => void;
  user: {
    role: string | null;
    id: string | null;
    email: string | null;
  };
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<{
    role: string | null;
    id: string | null;
    email: string | null;
  }>({
    role: null,
    id: null,
    email: null,
  });

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("http://localhost:3000/auth/me", {
          method: "GET",
          credentials: "include", // Include httpOnly cookies
        });

        if (res.ok) {
          const userData = await res.json();
          console.log("THE REQUSETS CAFSDC", userData);
          setIsAuthenticated(true);
          setUser({
            role: userData.role,
            id: userData.id || userData.sub || null,
            email: userData.email,
          });
        } else {
          setIsAuthenticated(false);
          setUser({ role: null, id: null, email: null });
        }
      } catch (err) {
        console.log("Auth check failed:", err);
        setIsAuthenticated(false);
        setUser({ role: null, id: null, email: null });
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = (
    userRole?: "admin" | "student" | "teacher",
    id?: string,
    userEmail?: string
  ) => {
    setIsAuthenticated(true);
    setUser({
      role: userRole || null,
      id: id || null,
      email: userEmail || null,
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser({ role: null, id: null, email: null });
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
