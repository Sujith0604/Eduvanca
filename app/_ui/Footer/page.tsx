"use client";
import { Email, Copyright } from "@mui/icons-material";
import { Instagram, WhatsApp, LinkedIn } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
          {/* Branding */}
          <div className="text-center md:text-left">
            <div className="mb-4">
              <Image
                src="https://eduvanca.com/footerLogo.jpg"
                alt="Eduvanca Logo"
                width={150}
                height={50}
                className="mx-auto md:mx-0"
              />
            </div>
            <p className="text-gray-400 max-w-md mb-4">
              Your complete student growth system for digital marketing and
              freelancing success.
            </p>

            {/* Social Media Links */}
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a
                href="https://www.instagram.com/eduvanca_?igsh=MWJpbXh4d3lrd3ZmNg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition"
                aria-label="Visit our Instagram"
              >
                <Instagram fontSize="medium" />
              </a>
              <a
                href="https://www.linkedin.com/company/eduvanca-learning/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition"
                aria-label="Visit our LinkedIn"
              >
                <LinkedIn fontSize="medium" />
              </a>
              <a
                href="https://wa.me/918807858256"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-500 transition"
                aria-label="Chat with us on WhatsApp"
              >
                <WhatsApp fontSize="medium" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Legal
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="https://eduvanca24.systeme.io/0a0674b5"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://eduvanca24.systeme.io/42219b55"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://eduvanca24.systeme.io/c055d0b3"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Cancellation & Refunds
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Support
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="https://eduvanca24.systeme.io/522d6786"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Shipping & Exchange
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://eduvanca24.systeme.io/20da25cf"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Contact
              </h3>
              <div className="flex items-center gap-2 text-gray-400 mb-4">
                <Email className="text-blue-400" />
                <Link
                  href="mailto:contact@eduvanca.com"
                  className="hover:text-white transition"
                >
                  contact@eduvanca.com
                </Link>
              </div>

              {/* WhatsApp Contact */}
              <div className="flex items-center gap-2 text-gray-400">
                <WhatsApp className="text-green-400" />
                <a
                  href="https://wa.me/918807858256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <div className="flex items-center gap-1">
            <Copyright className="text-xs" />
            <span>All Rights Reserved © 2025 Upcurv Innovations Pvt Ltd</span>
          </div>

          <div>
            <span>Powered by </span>
            <Link
              href="https://accuratesoftwareandintegrators.com/"
              className="text-blue-400 hover:text-blue-300"
              target="_blank"
            >
              ASI
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
