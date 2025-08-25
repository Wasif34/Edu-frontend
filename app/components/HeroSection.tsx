import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  GraduationCap,
  Play,
  Users,
  BookOpen,
  Calendar,
  Star,
} from "lucide-react";
import "../assets/images/student.png";

import studentImage from "../assets/images/student.png";
import logo from "../assets/images/logo.png";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";

const HeroSection = () => {
  // Sample student avatars (you could replace with actual student photos)
  const studentAvatars = [
    { id: 1, name: "Student 1" },
    { id: 2, name: "Student 2" },
    { id: 3, name: "Student 3" },
    { id: 4, name: "Student 4" },
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-educore-light relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-educore-orange/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-educore-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-20 bg-educore-orange/30 rounded-full transform rotate-12"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-16 bg-educore-purple/40 rounded-full transform -rotate-45"></div>

      {/* Navigation */}

      {/* Hero Content */}
      <div className="container mx-auto px-6 md:px-12 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* 30 Days free trial badge */}
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-soft">
              <Star className="h-4 w-4 text-educore-orange fill-current" />
              <span className="text-sm font-medium text-educore-dark">
                30 Days free trial
              </span>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-educore-dark">
                Simplifying School Operations.
                <br />
                Maximizing{" "}
                <span className="bg-educore-orange text-white px-4 py-2 rounded-xl inline-block transform rotate-1">
                  Growth
                </span>
                <br />
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Edu-Connect is a modern school management system built to help
                academies and schools streamline operations, boost visibility,
                and attract more students with ease.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="hero"
                size="lg"
                className="bg-educore-purple hover:bg-educore-purple/90 text-white font-semibold"
                onClick={() => navigate("/auth/login")}
              >
                Get Started
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-educore-dark hover:text-educore-purple font-semibold flex items-center space-x-2"
              >
                <div className="w-10 h-10 bg-educore-orange rounded-full flex items-center justify-center">
                  <Play className="h-4 w-4 text-white fill-current ml-0.5" />
                </div>
                <span>Video Play</span>
              </Button>
            </div>

            {/* Student stats */}
            <div className="flex items-center space-x-4 pt-6">
              <div className="flex -space-x-2">
                {studentAvatars.map((student, index) => (
                  <div
                    key={student.id}
                    className="w-10 h-10 rounded-full bg-gradient-primary border-2 border-white flex items-center justify-center text-white font-semibold text-sm"
                    style={{ zIndex: studentAvatars.length - index }}
                  >
                    {index + 1}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-lg font-bold text-educore-dark">
                  10.00+ Active
                </div>
                <div className="text-sm text-muted-foreground">Student</div>
              </div>
            </div>
          </div>

          {/* Right Content - Student Image */}
          <div className="relative animate-fade-in-up [animation-delay:0.2s]">
            {/* Background decorative shape */}
            <div className="absolute inset-0 bg-gradient-to-br from-educore-purple to-educore-dark rounded-3xl transform rotate-6 scale-105"></div>

            {/* Main image container */}
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-large p-8">
              <img
                src={studentImage}
                alt="Happy student with books and headphones"
                className="w-full h-auto object-cover rounded-2xl"
              />

              {/* Decorative stripes */}
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-4 left-4 w-16 h-full bg-gradient-to-b from-pink-200/50 to-transparent rounded-full"></div>
                <div className="absolute top-4 left-8 w-16 h-full bg-gradient-to-b from-blue-200/30 to-transparent rounded-full"></div>
              </div>
            </div>

            {/* Floating cloud decoration */}
            <div className="absolute top-6 right-6 animate-float">
              <div className="w-12 h-8 bg-white rounded-full relative shadow-soft">
                <div className="absolute -left-2 top-2 w-6 h-6 bg-white rounded-full"></div>
                <div className="absolute -right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Curved arrow decoration */}
            <div className="absolute bottom-12 -left-8">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                className="text-educore-orange"
                fill="none"
              >
                <path
                  d="M10 50 Q30 20 50 30"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <path
                  d="M45 25 L50 30 L45 35"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Features section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-6 text-center hover:shadow-medium transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <BookOpen className="h-12 w-12 text-educore-purple mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-educore-dark">
              Expert Courses
            </h3>
            <p className="text-muted-foreground">
              Learn from industry professionals with real-world experience
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-medium transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <Users className="h-12 w-12 text-educore-orange mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-educore-dark">
              Community Learning
            </h3>
            <p className="text-muted-foreground">
              Join thousands of learners in our vibrant community
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-medium transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <Calendar className="h-12 w-12 text-educore-purple mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-educore-dark">
              Flexible Schedule
            </h3>
            <p className="text-muted-foreground">
              Learn at your own pace with lifetime access to content
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
