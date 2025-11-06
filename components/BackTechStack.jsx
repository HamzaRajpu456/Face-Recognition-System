"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardBody } from "@nextui-org/react";
import TechModal from "./TechModal";

const Stacks = [
  {
    name: "FastAPI",
    description:
      "FastAPI is a modern, fast (high-performance), web framework for building APIs with Python 3.7+ based on standard Python type hints.",
  },
  {
    name: "CV2",
    description:
      "CV2 is a library primarily used for image processing tasks in Python, offering various computer vision functionalities like image manipulation and analysis.",
  },
  {
    name: "Firebase Admin",
    description:
      "Firebase Admin SDK allows server-side (backend) processing in applications built with Firebase, enabling integration with Firebase services programmatically.",
  },
  {
    name: "Numpy",
    description:
      "Numpy is a powerful library in Python for numerical computing, providing support for large, multi-dimensional arrays and matrices, along with mathematical functions.",
  },
  {
    name: "Face Recognition",
    description:
      "Face Recognition is a Python library for recognizing and manipulating faces from Python or from the command line, with multiple features for face detection and recognition.",
  },
  {
    name: "Cors",
    description:
      "Cors (Cross-Origin Resource Sharing) is a mechanism that allows restricted resources on a web page to be requested from another domain outside the domain.",
  },
  {
    name: "UviCorn",
    description:
      "Uvicorn is a lightning-fast ASGI server implementation, using uvloop and httptools for performance and supporting asynchronous request handling in Python.",
  },
];

const containerVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const BackTechStack = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <div className="py-10">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, delay: 0 }}
        className="text-center py-10"
      >
        <h2 className="text-3xl font-bold">Backend Tech Stack</h2>
      </motion.div>

      <motion.div
        ref={containerRef}
        className="flex flex-wrap justify-center gap-4 p-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {Stacks.map((tech, index) => (
          <TechModal key={index} tech={tech} />
        ))}
      </motion.div>
    </div>
  );
};

export default BackTechStack;
