
import { useEffect, useState } from "react";

const CURRENT_YEAR = new Date().getFullYear();
import {
  MapPin,
  Construction,
  Trash2,
  Lightbulb,
  Droplets,
  CircleCheck,
  CircleAlert,
  Camera,
  ClipboardList,
  Users,
} from "lucide-react";

import api from "../services/api";

// Complaint categories
const categories = [
  {
    title: "Road Damage",
    description: "Report potholes and damaged roads.",
    icon: Construction,
  },
  {
    title: "Garbage",
    description: "Report waste and illegal dumping.",
    icon: Trash2,
  },
  {
    title: "Streetlights",
    description: "Report broken streetlights.",
    icon: Lightbulb,
  },
  {
    title: "Drainage",
    description: "Report blocked drains and flooding.",
    icon: Droplets,
  },
];

// How NagarWatch works
const steps = [
  {
    title: "Report an Issue",
    description: "Upload a photo and provide details.",
    icon: Camera,
  },
  {
    title: "Track Progress",
    description: "Follow your complaint status.",
    icon: ClipboardList,
  },
  {
    title: "Build a Better Community",
    description: "Help improve your neighbourhood.",
    icon: Users,
  },
];

function Home() {
  const [status, setStatus] = useState("checking");

  // Check backend and database connection
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");

        if (
          response.data.success &&
          response.data.database === "Connected"
        ) {
          setStatus("connected");
        } else {
          setStatus("disconnected");
        }
      } catch (error) {
        console.error("Backend connection failed:", error);
        setStatus("disconnected");
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      {/* Navigation Bar */}

      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

          <a href="/" className="flex items-center gap-2">
            <div className="bg-green-700 text-white p-2 rounded-lg">
              <MapPin size={25} />
            </div>

            <h1 className="text-2xl font-bold text-green-800">
              NagarWatch
            </h1>
          </a>

          <div className="hidden sm:flex items-center gap-6 text-slate-600">
            <a href="/" className="hover:text-green-700">
              Home
            </a>

            <a href="#features" className="hover:text-green-700">
              Features
            </a>

            <a href="#about" className="hover:text-green-700">
              About
            </a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}

      <section className="bg-green-50 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-green-700 font-semibold tracking-wider text-sm mb-4">
            SMART CITIZENS. SMART COMMUNITIES.
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Your Voice.
            <br />
            <span className="text-green-700">
              Your Community.
            </span>
          </h2>

          <p className="text-slate-600 text-lg mt-6 max-w-2xl mx-auto">
            Report local civic issues, track their progress
            and help build a cleaner, safer and better Nepal.
          </p>

          <a
            href="#features"
            className="inline-block mt-8 bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore Features
          </a>

        </div>
      </section>

      {/* Complaint Categories */}

      <section
        id="features"
        className="max-w-7xl w-full mx-auto px-6 py-16"
      >
        <h2 className="text-3xl font-bold text-center mb-3">
          What can you report?
        </h2>

        <p className="text-center text-slate-600 mb-10">
          Help identify problems in your community.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="bg-green-100 text-green-700 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {category.title}
                </h3>

                <p className="text-slate-600">
                  {category.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* How It Works */}

      <section id="about" className="bg-white px-6 py-16">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-10">
            How NagarWatch Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="text-center p-6"
                >
                  <div className="bg-green-100 text-green-700 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {index + 1}. {step.title}
                  </h3>

                  <p className="text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* System Connection Status */}

      <section className="max-w-7xl w-full mx-auto px-6 py-10">

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-3">

          {status === "checking" && (
            <p className="text-slate-600">
              Checking system connection...
            </p>
          )}

          {status === "connected" && (
            <>
              <CircleCheck
                className="text-green-600 shrink-0"
                size={30}
              />

              <div>
                <h3 className="font-semibold text-green-700">
                  System Connected
                </h3>

                <p className="text-sm text-slate-600">
                  Backend API and local MongoDB are operational.
                </p>
              </div>
            </>
          )}

          {status === "disconnected" && (
            <>
              <CircleAlert
                className="text-red-600 shrink-0"
                size={30}
              />

              <div>
                <h3 className="font-semibold text-red-700">
                  Connection Failed
                </h3>

                <p className="text-sm text-slate-600">
                  Please check the backend server and MongoDB.
                </p>
              </div>
            </>
          )}

        </div>
      </section>

      {/* Footer */}

      <footer className="mt-auto bg-slate-900 text-slate-300 text-center py-8 px-4">

        <p className="text-lg font-semibold text-white mb-2">
          NagarWatch
        </p>

        <p className="text-sm">
          Community-Based Civic Issue Reporting System
        </p>

        <p className="text-sm mt-3">
          &copy; {CURRENT_YEAR} NagarWatch
          | BCA Final Year Project
        </p>

      </footer>

    </div>
  );
}

export default Home;
