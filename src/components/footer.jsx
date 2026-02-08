import React from "react";
import { FaGithub, FaLinkedin, FaBriefcase, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-10px bg-gray-100 dark:bg-gray-900 border-t border-gray-300 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 m-2">
          <a
            href="https://github.com/Yashsandipmalavade"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition text-xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/yash-malavade-a09962253/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition text-xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.naukri.com/mnjuser/profile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition text-xl"
          >
            <FaBriefcase />
          </a>
          <a
            href="mailto:yashmalavade2121@gmail.com"
            className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition text-xl"
          >
            <FaEnvelope />
          </a>
        </div>
        <div className="border-t border-gray-300 dark:border-gray-700 my-4 w-2/3 mx-auto"></div>
        <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-cyan-600 dark:text-cyan-400">
            Yash Malavade
          </span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
