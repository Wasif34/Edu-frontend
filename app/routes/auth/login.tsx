import React from "react";
import { Navigate, useNavigate } from "react-router";
import { useForm, Controller } from "react-hook-form";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "~/components/ui/select";
import { Card } from "~/components/ui/card";
import { useAuth } from "~/context/authContext";

type FormValues = {
  accountType: "admin" | "student" | "teacher";
  email: string;
  password: string;
};

export default function Login() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = React.useState("");
  const [isError, setIsError] = React.useState(false);
  const { isAuthenticated, user, login, isLoading } = useAuth(); // Add isLoading

  console.log("isAuthenticated in Login:", isAuthenticated);
  console.log("user in Login:", user);
  console.log("isLoading in Login:", isLoading);

  const {
    handleSubmit,
    control,
    register,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { accountType: "student", email: "", password: "" },
  });

  const onSubmit = async (data: FormValues) => {
    console.log("Logging in with data:", data);

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          accountType: data.accountType,
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Login failed:", errorData.message);
        setErrorMessage(errorData.message || "Login failed");
        setIsError(true);
        return;
      }

      const result = await response.json();
      console.log("Login successful:", result);

      // Call the login function to update auth state
      login(data.accountType, result.user?.id, result.user?.email);

      // Use navigate() instead of returning JSX
      navigate(`/dashboard/${data.accountType}`);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  // Show loading state while auth is being checked
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Only check authentication after loading is complete
  if (isAuthenticated) {
    const role = user?.role?.toLowerCase();
    return <Navigate to={`/dashboard/${role}`} replace />;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-educore-light dark:bg-educore-dark p-6">
      <Card className="w-full max-w-lg mx-auto p-8 bg-white dark:bg-educore-dark shadow-large transform -translate-y-40">
        <header className="mb-6 text-center mt-4">
          <h1 className="text-2xl font-bold text-educore-dark dark:text-educore-light">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sign in to your account to continue
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="accountType" className="mb-2 block text-sm">
              Account Type
            </Label>
            <Controller
              control={control}
              name="accountType"
              render={({ field }) => (
                <Select
                  onValueChange={(v) => field.onChange(v)}
                  value={field.value}
                >
                  <SelectTrigger id="accountType" className="w-full">
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div>
            <Label htmlFor="email" className="mb-2 block text-sm">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-destructive mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="password" className="mb-2 block text-sm">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.password && (
              <p className="text-xs text-destructive mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          {isError && (
            <div className="p-2 bg-destructive/10 text-destructive border border-destructive rounded-md mt-2">
              {errorMessage}
            </div>
          )}

          <div className="flex items-center justify-between mt-2">
            <div className="text-sm text-muted-foreground">
              <a
                className="text-educore-purple hover:underline"
                href="/auth/forgot"
              >
                Forgot password?
              </a>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-educore-purple"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </form>

        <footer className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <a
            className="text-educore-orange hover:underline"
            href="/auth/register"
          >
            Create one
          </a>
        </footer>
      </Card>
    </main>
  );
}
