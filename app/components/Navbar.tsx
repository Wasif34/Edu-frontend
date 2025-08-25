import React from "react";
import logo from "../assets/images/logo.png";
import { Button } from "./ui/button";
import { useNavigate } from "react-router";
export default function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="flex items-center bg-educore-light justify-between md:px-12 relative z-10 ">
      <div className="flex items-center space-x-3 ">
        <img src={logo} alt="educore logo" className="h-40 w-40 object-cover" />
      </div>

      <div className="hidden md:flex items-center space-x-8">
        <a
          href="/"
          className="text-foreground hover:text-educore-purple transition-colors font-medium"
        >
          Home+
        </a>
        <a
          href="#"
          className="text-muted-foreground hover:text-educore-purple transition-colors"
        >
          About Us+
        </a>
        <a
          href="#"
          className="text-muted-foreground hover:text-educore-purple transition-colors"
        >
          Courses+
        </a>
        <a
          href="#"
          className="text-muted-foreground hover:text-educore-purple transition-colors"
        >
          Blog+
        </a>
        <a
          href="#"
          className="text-muted-foreground hover:text-educore-purple transition-colors"
        >
          Contact Us+
        </a>
        <Button
          variant="outline"
          size="sm"
          className="border-educore-orange text-educore-orange hover:bg-educore-orange hover:text-white"
          onClick={() => navigate("/auth/login")}
        >
          View Demo
        </Button>
      </div>
    </nav>
  );
}
