"use client";
import {
  Email,
  Phone,
  WhatsApp,
  Instagram,
  LinkedIn,
  YouTube,
} from "@mui/icons-material";
import Link from "next/link";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reach out to us through any of these channels
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className="bg-blue-50 p-8 rounded-xl text-center hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Email className="text-blue-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Email Us
            </h3>
            <Link
              href="mailto:contact@eduvanca.com"
              className="text-blue-600 hover:text-blue-800 transition-colors text-lg"
            >
              contact@eduvanca.com
            </Link>
          </div>

          {/* WhatsApp */}
          <div className="bg-green-50 p-8 rounded-xl text-center hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <WhatsApp className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              WhatsApp
            </h3>
            <Link
              href="https://wa.me/918807858256"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-800 transition-colors text-lg"
            >
              +91 88078 58256
            </Link>
          </div>

          {/* Phone */}
          <div className="bg-purple-50 p-8 rounded-xl text-center hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone className="text-purple-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Call Us
            </h3>
            <Link
              href="tel:+918807858256"
              className="text-purple-600 hover:text-purple-800 transition-colors text-lg"
            >
              +91 88078 58256
            </Link>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold mb-8 text-gray-800">
            Connect With Us On Social Media
          </h3>
          <div className="flex justify-center gap-8">
            <Link
              href="https://www.instagram.com/eduvanca_?igsh=MWJpbXh4d3lrd3ZmNg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 hover:text-pink-800 transition-colors"
              aria-label="Instagram"
            >
              <Instagram style={{ fontSize: "2.5rem" }} />
            </Link>
            <Link
              href="https://www.linkedin.com/company/eduvanca-learning/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedIn style={{ fontSize: "2.5rem" }} />
            </Link>
            <Link
              href="https://youtube.com/@eduvanca?si=U6Mf0LpP4qPju5K5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:text-red-800 transition-colors"
              aria-label="YouTube"
            >
              <YouTube style={{ fontSize: "2.5rem" }} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
