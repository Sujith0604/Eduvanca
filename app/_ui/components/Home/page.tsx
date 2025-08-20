"use client";
import Image from "next/image";
import ArrowForward from "@mui/icons-material/ArrowForward";
import School from "@mui/icons-material/School";
import PlayCircleOutline from "@mui/icons-material/PlayCircleOutline";
import Link from "next/link";

const HomePage = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-600 text-white overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <School
          className="w-full h-full text-white opacity-20"
          style={{ fontSize: "20rem" }}
        />
      </div>

      {/* Content container */}
      <div className="container mx-auto px-6 py-20 md:px-12 lg:px-24 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text content */}
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Learn. <span className="text-yellow-400">Execute.</span> Earn.
              <br />
              <span className="text-blue-200">The Smarter Way to Skill Up</span>
            </h1>

            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto lg:mx-0">
              Learn the basics. Execute with purpose. Earn through results. A
              complete system designed for students who want to grow smarter and
              faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="https://eduvanca24.systeme.io/payment-gateway">
                {" "}
                <button className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105 flex items-center gap-2">
                  Get Started <ArrowForward className="ml-2" />
                </button>
              </Link>

              <Link href="https://youtube.com/@eduvanca?si=U6Mf0LpP4qPju5K5">
                {" "}
                <button className="px-8 py-3 border-2 border-white hover:bg-white/10 font-medium rounded-lg transition-all flex items-center gap-2">
                  <PlayCircleOutline /> Watch Demo
                </button>
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-xl aspect-square">
              <Image
                src="https://eduvanca.com/hero.avif"
                alt="Students learning"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll Down</span>
          <ArrowForward
            className="animate-pulse"
            style={{ transform: "rotate(90deg)" }}
          />
        </div>
      </div>
    </section>
  );
};

export default HomePage;
