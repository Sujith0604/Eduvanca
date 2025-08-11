"use client";
import { Stars, School, Work } from "@mui/icons-material";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
            <Stars className="text-yellow-400" /> BUILD SKILLS THAT PAY
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 max-w-4xl mx-auto leading-tight">
            Master Digital Marketing & Freelancing with Our Dual-Course Student
            Growth Model
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Digital Marketing Card */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-full">
                <School
                  className="text-blue-600"
                  style={{ fontSize: "2rem" }}
                />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">
                FOUNDATION TO DIGITAL MARKETING
              </h3>
            </div>
            <p className="text-gray-700 mb-6">
              This crash course is designed to give you a clear and
              beginner-friendly understanding of what digital marketing is and
              how it actually works in real business environments.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">✓</span>
                <span className=" text-gray-600">
                  How social media, SEO, and email marketing work
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">✓</span>
                <span className=" text-gray-600">
                  Basics of running online ads (like Google & Instagram)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">✓</span>
                <span className=" text-gray-600">
                  How brands grow digitally through real strategies
                </span>
              </div>
            </div>
            <div className="mt-8 bg-white p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-medium">
                🌱 Perfect for students, beginners, and curious minds looking to
                explore the digital space.
              </p>
            </div>
          </div>

          {/* Freelancing Card */}
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-yellow-100 rounded-full">
                <Work
                  className="text-yellow-600"
                  style={{ fontSize: "2rem" }}
                />
              </div>
              <h3 className="text-2xl font-bold text-yellow-900">
                THE FREELANCER&apos;S WAY — INTRO TO FREELANCING
              </h3>
            </div>
            <p className="text-gray-700 mb-6">
              This foundational course introduces you to the freelancing world,
              how people earn from skills online, and how you can start building
              your own freelancing journey as a student.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-yellow-600 font-bold">✓</span>
                <span className=" text-gray-600">
                  What freelancing really is (and isn&apos;t)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-yellow-600 font-bold">✓</span>
                <span className=" text-gray-600">
                  How platforms like Fiverr, Upwork work
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-yellow-600 font-bold">✓</span>
                <span className=" text-gray-600">
                  What services you can offer and how to get started
                </span>
              </div>
            </div>
            <div className="mt-8 bg-white p-4 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 font-medium">
                🎯 Ideal for students looking to build a side income through
                online skills.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-blue-600 text-white p-6 rounded-xl text-center">
            <p className="text-3xl font-bold mb-2">100+</p>
            <p className="text-blue-100">Students Trained</p>
          </div>
          <div className="bg-yellow-400 text-blue-900 p-6 rounded-xl text-center">
            <p className="text-3xl font-bold mb-2">2</p>
            <p className="text-blue-900">Comprehensive Courses</p>
          </div>
          <div className="bg-blue-700 text-white p-6 rounded-xl text-center">
            <p className="text-3xl font-bold mb-2">10+</p>
            <p className="text-blue-200">Practical Modules</p>
          </div>
          <div className="bg-yellow-500 text-white p-6 rounded-xl text-center">
            <p className="text-3xl font-bold mb-2">1</p>
            <p className="text-white">Growth System</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
