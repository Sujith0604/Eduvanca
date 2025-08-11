"use client";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import Link from "next/link";
import { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is the Eduvanca Student Growth System?",
      answer:
        "Eduvanca Student Growth System is a 3-phase model — Learn, Execute, and Earn — designed to help students understand foundations of digital marketing and freelancing from scratch and apply their skills to real-world projects that generate income.",
    },
    {
      question: "What will I learn in this system?",
      answer:
        "You&apos;ll start with the basics of digital marketing (SEO, social media, ads, funnels), move into freelancing skills (client handling, portfolio creation, pricing), and finally implement what you&apos;ve learned through guided tasks.",
    },
    {
      question: "What is the follow-up program mentioned in the course?",
      answer:
        "This program offers generating side hustle which can be very useful for students as well as other professions who are seeking secondary income, not complicated you just apply what you&apos;ve learnt from the course. The margin of per reward is higher which will be an ultimate win-win for you. More detailed instructions for this program is attached at the end of our course.",
    },
    {
      question:
        "What if I&apos;m not interested in the earning program after the course?",
      answer:
        "That&apos;s completely okay! The follow-up program is optional. Even if you choose not to participate, you still gain full value from the course content and certification.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h5 className="text-blue-600 font-semibold uppercase tracking-wider mb-4">
            NEED SOME ANSWERS?
          </h5>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={`w-full flex justify-between items-center p-6 md:p-8 text-left ${
                  activeIndex === index ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {faq.question}
                </h3>
                {activeIndex === index ? (
                  <ExpandLess className="text-blue-600" />
                ) : (
                  <ExpandMore className="text-gray-500" />
                )}
              </button>

              <div
                className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? "max-h-96 pb-6" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Still have questions? We&apos;re here to help!
          </p>
          <Link href="https://eduvanca24.systeme.io/20da25cf">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105">
              Contact Support
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
