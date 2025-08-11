"use client";
import {
  School,
  Bolt,
  TrendingUp,
  Groups,
  Schedule,
  Work,
  SchoolOutlined,
  MonetizationOn,
} from "@mui/icons-material";
import Link from "next/link";

const ServicePage = () => {
  const features = [
    {
      title: "Foundation That Works",
      description:
        "We break down digital marketing & freelancing into clear, beginner-friendly lessons. Learn only what matters — no fluff, just action-ready knowledge.",
      icon: <School className="text-blue-500" style={{ fontSize: "2.5rem" }} />,
    },
    {
      title: "Learn. Execute. Earn.",
      description:
        "We don&apos;t just teach — we help you to implement what you had learned through our course in our Earning Program and get rewards.",
      icon: <Bolt className="text-yellow-400" style={{ fontSize: "2.5rem" }} />,
    },
    {
      title: "Built for Students",
      description:
        "We simplify complex skills into clear actions, designed around how students learn and grow.",
      icon: <Groups className="text-blue-400" style={{ fontSize: "2.5rem" }} />,
    },
    {
      title: "Your Growth Platform",
      description:
        "Whether you&apos;re starting out or upskilling, our model gives you clarity, structure, and confidence.",
      icon: (
        <TrendingUp className="text-green-400" style={{ fontSize: "2.5rem" }} />
      ),
    },
  ];

  const benefits = [
    {
      title: "Beginner-Friendly Approach",
      description:
        "Every module breaks down complex topics into beginner-friendly steps — whether it&apos;s marketing or freelancing, we make it easy to understand and apply.",
      icon: (
        <SchoolOutlined
          className="text-blue-400"
          style={{ fontSize: "2.5rem" }}
        />
      ),
    },
    {
      title: "Flexible Learning",
      description:
        "Whether you&apos;re in college or working part-time, our self-paced model fits your lifestyle. Learn on your time, your terms.",
      icon: (
        <Schedule className="text-purple-400" style={{ fontSize: "2.5rem" }} />
      ),
    },
    {
      title: "Earning Program",
      description:
        "Access our Follow-Up Earning Program after the course — get freelance tasks, and hands-on experience that pays.",
      icon: (
        <MonetizationOn
          className="text-yellow-500"
          style={{ fontSize: "2.5rem" }}
        />
      ),
    },
    {
      title: "Industry-Relevant Skills",
      description:
        "Gain skills in Digital Marketing and Freelancing that help you land gigs, internships, or even start your own side hustle.",
      icon: <Work className="text-green-500" style={{ fontSize: "2.5rem" }} />,
    },
  ];

  return (
    <section id="service" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Why <span className="text-blue-600">EDUVANCA?</span>
          </h1>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-blue-50 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              MORE THAN JUST A COURSE
            </h2>
            <p className="text-xl text-blue-600 font-medium mb-6">
              Not Just Learning — It&apos;s a Student Growth System
            </p>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="p-4 bg-blue-50 rounded-full">
                    {benefit.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Transform Your Learning Journey?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who&apos;ve accelerated their careers
            with our proven system.
          </p>
          <Link href="https://eduvanca24.systeme.io/payment">
            <button className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105">
              Enroll Now
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicePage;
