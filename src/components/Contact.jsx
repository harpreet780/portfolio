import React from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="relative py-10 sm:py-20 overflow-hidden">
      {/* Floating Shapes */}
      {/* <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-gradient-to-br from-purple-400/10 to-pink-500/10 rounded-full animate-float"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full animate-float-delayed"></div> */}
        <div className="text-center mb-5 sm:mb-16">
          <h2 className="text-4xl font-bold text-white mb-2">
            Get In  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-[60%] mx-auto">
         I'm always interested in new opportunities and interesting projects. Let's discuss how we can work together! </p>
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
            <a href="mailto:harpreet.kaur@email.com" className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition transform sm:hover:-translate-y-1">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-4 rounded-lg text-2xl">
                <FiMail />
              </div>
              <div>
                <h4 className="text-white font-semibold">Email</h4>
                <p className="text-gray-300">harpreetsaini7973@gmail.com</p>
              </div>
            </a>

            <a href="tel:+917973953228" className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition transform sm:hover:-translate-y-1">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white p-4 rounded-lg text-2xl">
                <FiPhone />
              </div>
              <div>
                <h4 className="text-white font-semibold">Phone</h4>
                <p className="text-gray-300">+91 7973959228</p>
              </div>
            </a>

            <div className="w-full flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition transform sm:hover:-translate-y-1">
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
      </div>
    </section>
  );
};

export default Contact;
