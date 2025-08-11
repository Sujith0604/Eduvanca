"use client";
import { CheckCircle, Stars, Bolt, School, Work } from "@mui/icons-material";
import Link from "next/link";

const Pricing = () => {
  const features = [
    "Learn digital marketing: SEO, Social Media, Funnels, and Ads",
    "Master freelancing: Client hunting, portfolio building, pricing",
    "Execute and Earn through our exclusive student program",
    "Get Certified in both Digital Marketing and Freelancing",
    "Lifetime access to course materials",
    "Community support and mentorship",
  ];

  const paymentUrl = "https://eduvanca24.systeme.io/payment";

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h5 className="text-blue-600 font-semibold uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
            <Stars className="text-yellow-400" /> READY TO GET STARTED?
          </h5>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 max-w-3xl mx-auto">
            Join the Eduvanca Student Growth System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            🎯 2-in-1 Crash Course Bundle: Master Digital Marketing and
            kickstart your Freelancing journey
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Left Side - Course Info */}
            <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 p-8 md:p-12 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500 rounded-full">
                  <Bolt className="text-white" style={{ fontSize: "1.5rem" }} />
                </div>
                <h2 className="text-2xl font-bold">
                  SkillStack Duo: Marketing & Freelancing
                </h2>
              </div>

              <h3 className="text-xl font-semibold mb-2 text-blue-100">
                Foundation to Digital Marketing + The Freelancer&apos;s Way
              </h3>

              <div className="flex items-end gap-4 my-8">
                <span className="text-4xl font-bold">₹5000</span>
                <span className="text-lg text-blue-200 line-through">
                  ₹7000
                </span>
                <span className="bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold">
                  30% OFF
                </span>
              </div>

              <Link href={paymentUrl}>
                <button className="w-full py-4 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 mb-6">
                  Enroll Today
                </button>
              </Link>

              <div className="flex items-center gap-4 text-blue-100">
                <CheckCircle className="text-yellow-400" />
                <span>Limited time offer</span>
              </div>
            </div>

            {/* Right Side - Features */}
            <div className="md:w-1/2 p-8 md:p-12">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <School className="text-blue-600" />
                <Work className="text-yellow-500" />
                <span>What You&apos;ll Get:</span>
              </h3>

              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-blue-800 font-medium flex items-center gap-2">
                  <Stars className="text-yellow-400" />
                  Bonus: Free access to all future course updates
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials/Trust Signals */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-blue-600 text-3xl font-bold mb-2">500+</div>
            <div className="text-gray-600">Students Enrolled</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-blue-600 text-3xl font-bold mb-2">4.9★</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-blue-600 text-3xl font-bold mb-2">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-12 text-center bg-white p-6 rounded-xl shadow-sm border border-blue-100 max-w-2xl mx-auto">
          <div className="text-blue-600 font-bold mb-2">
            30-Day Money Back Guarantee
          </div>
          <p className="text-gray-600">
            We&apos;re so confident you&apos;ll love our courses that we offer a
            full refund if you&apos;re not satisfied within 30 days.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
