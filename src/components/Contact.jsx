import React from "react";
import { FiMail, FiPhone, FiMapPin, FiSend, FiHeart, FiCoffee } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Floating Shapes */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-2">
            Get In  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-[60%] mx-auto">
           I'm currently looking for new opportunities to grow and contribute to exciting projects. Whether you have a job opportunity, want to discuss a project, or just want to say hi, I'd love to hear from you!
          </p>
        </div>
      <div className="absolute top-1/5 left-1/5 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full animate-[float_9s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-1/5 right-1/5 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full animate-[float_11s_ease-in-out_infinite]"></div>

      <div className="container mx-auto px-4">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Let's Start a <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Conversation</span>
            </h3>
            <p className="text-gray-300">
              I'm currently looking for new opportunities and would love to hear about your next project. Whether you have a question or just want to say hello, I'll try my best to get back to you!
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex items-start w-full gap-5 flex-col md:flex-row md:justify-between">
            <a href="mailto:harpreet.kaur@email.com" className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-4 rounded-lg text-2xl">
                <FiMail />
              </div>
              <div>
                <h4 className="text-white font-semibold">Email</h4>
                <p className="text-gray-300">harpreet.kaur@email.com</p>
              </div>
            </a>

            <a href="tel:+917973953228" className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white p-4 rounded-lg text-2xl">
                <FiPhone />
              </div>
              <div>
                <h4 className="text-white font-semibold">Phone</h4>
                <p className="text-gray-300">+91 7973959228</p>
              </div>
            </a>

            <div className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white p-4 rounded-lg text-2xl">
                <FiMapPin />
              </div>
              <div>
                <h4 className="text-white font-semibold">Location</h4>
                <p className="text-gray-300">Punjab, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        {/* <div className="border border-white/10 rounded-2xl p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-white font-semibold mb-2" htmlFor="name">Full Name *</label>
                <input type="text" id="name" className="p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20" placeholder="Your Name" required />
              </div>
              <div className="flex flex-col">
                <label className="text-white font-semibold mb-2" htmlFor="email">Email Address *</label>
                <input type="email" id="email" className="p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-white font-semibold mb-2" htmlFor="subject">Subject *</label>
              <input type="text" id="subject" className="p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20" placeholder="Subject" required />
            </div>
            <div className="flex flex-col">
              <label className="text-white font-semibold mb-2" htmlFor="message">Message *</label>
              <textarea id="message" rows="6" className="p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20" placeholder="Your message..." required></textarea>
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold py-4 rounded-xl transition-transform duration-300">
              <FiSend /> Send Message
            </button>
          </form>
        </div> */}
      </div>
    </section>
  );
};

export default Contact;
