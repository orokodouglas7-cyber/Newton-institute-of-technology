import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";
import { motion } from "framer-motion"; // ✅ FIX: Import motion

const NotFound = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen text-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="space-y-6"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <motion.div
          className="inline-block mb-6"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FaExclamationTriangle size={80} className="text-yellow-500" />
        </motion.div>

        <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Oops! The page you're looking for doesn’t exist or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 text-white bg-blue-600 rounded-2xl hover:bg-blue-700 transition-all"
        >
          <FaHome />
          Return Home
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default NotFound;
