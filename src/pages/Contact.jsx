import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return setStatus("error");
    setStatus("sent");
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 text-center mb-8">
        Contact Us
      </h2>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Form */}
        <div className="flex-1 bg-white shadow-lg rounded-xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="name"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              onChange={handleChange}
            />
            <input
              name="email"
              placeholder="Your Email"
              type="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 h-32 resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              onChange={handleChange}
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Send Message
            </button>

            {status === "sent" && (
              <p className="text-green-600 text-sm text-center mt-2">
                Message sent successfully!
              </p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-sm text-center mt-2">
                Please fill all fields.
              </p>
            )}
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex-1 bg-blue-50 shadow-lg rounded-xl p-6 sm:p-8 space-y-6">
          <h3 className="text-2xl font-semibold text-blue-700">Get in Touch</h3>
          <p className="text-gray-700">We would love to hear from you. Reach out via any of the channels below:</p>

          {/* Location */}
          <div className="flex items-center gap-3 text-gray-700">
            <FaMapMarkerAlt className="text-blue-600" />
            <span>XXX XXXXX XXXXX XX</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 text-gray-700">
            <FaPhoneAlt className="text-blue-600" />
            <span>8198036152</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 text-gray-700">
            <FaEnvelope className="text-blue-600" />
            <span>sewaksandhran001@gmail.com</span>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="text-white bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition">
              <FaFacebookF />
            </a>
            <a href="#" className="text-white bg-blue-400 hover:bg-blue-500 p-3 rounded-full transition">
              <FaTwitter />
            </a>
            <a href="#" className="text-white bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition">
              <FaInstagram />
            </a>
            <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 p-3 rounded-full transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
