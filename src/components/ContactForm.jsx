import React from "react";
import { useState } from "react";
import { FaBriefcase, FaEnvelope, FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function ContactForm() {
  const [form, setform] = useState({
    name: "",
    email: "",
    message: ""
  })
  const handleSubmit = (e) => {
    e.preventDefault();//stop the default values and stop the refresh of page 
    // You can add form handling logic here
    console.log(form);
  };
  return (
    <section id="contact" className="py-20 ">

      <h2 className="text-4xl font-bold text-center mb-12">
        Contact Me
      </h2>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 px-6">
        <div className="w-full md:w-1/2 p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold mb-4">Let’s Work Together</h3>

          <p className="text-600 mb-4">
            I am actively seeking new career opportunities and welcome discussions related to suitable roles, projects, or professional collaborations.
          </p>

          <p><strong>Email:</strong> yashmalavade2121@gmail.com</p>
          <p><strong>Phone:</strong> +91 9527636626</p>
          <p><strong>Location:</strong> Pune, Maharashtra</p>
          <div className="flex justify-center space-x-8 m-8">
            <a
              href="https://wa.me/919527636626"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full 
             bg-green-500  text-2xl 
             hover:bg-green-600 transition duration-300 shadow-md"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.instagram.com/yashh_malvade"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full 
               bg-gradient-to-tr from-pink-500 to-purple-600 
                text-xl hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.naukri.com/mnjuser/profile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full 
               bg-blue-600  text-xl 
               hover:bg-blue-700 transition"
            >
              <FaBriefcase />
            </a>
            <a
              href="mailto:yashmalavade2121@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              //noopener noreferrer prevents malicious access when opening new tabs.
              className="flex items-center justify-center w-12 h-12 rounded-full 
               bg-red-500  text-xl 
               hover:bg-red-600 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2  p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold mb-4">Contact Form</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full text-black p-3 border rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full text-black p-3 border rounded"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full text-black p-3 border rounded"
            />
            <button className="w-full bg-blue-600 text-white py-3 rounded">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section >
  );
};


// e stands for event.
// When you submit a form, the browser automatically creates an event object and passes it to your function.
// <form onSubmit={handleSubmit}>
// ⬆️ This means:
// “When the form is submitted, call handleSubmit and give it the event details.”
// So React automatically does:
// handleSubmit(event)
// The e object contains:
// Which element triggered the event
// Default browser behavior
// Methods like:
// e.preventDefault()
// e.target
// e.target.value
// ❗ Why e.preventDefault() is required
// By default, HTML forms reload the page when submitted.
// So when you write:
// You are telling the browser:
// ❌ “Don’t refresh the page”
// ✅ “Let React handle this form”
// Without it:
// Page refreshes
// Console clears
// Your data disappears
// ❌ What happens if you remove e?
// const handleSubmit = () => {
//   e.preventDefault(); // ❌ ERROR
// };

// You’ll get:
// ReferenceError: e is not defined
// Because e only exists if you receive it as a parameter.
// ✅ Correct & clean way
// const handleSubmit = (e) => {
//   e.preventDefault();
//   console.log(form);
// };
// 🧠 Simple analogy
// Think of e like a remote control sent by the browser.
// If you don’t take it, you can’t stop the default action.