"use client";
import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import TechModal from "./TechModal";

const Stacks = [
  {
    name: "Next.js",
    description:
      "A React framework for server-side rendering and generating static websites, enhancing performance, SEO, and providing an integrated developer experience.",
  },
  {
    name: "React",
    description:
      "A JavaScript library for building user interfaces, focusing on component-based architecture and a virtual DOM for efficient updates and rendering.",
  },
  {
    name: "Firebase",
    description:
      "A platform by Google offering backend services like authentication, real-time databases, and cloud storage, facilitating rapid app development.",
  },
  {
    name: "Framer Motion",
    description:
      "An animation library for React, enabling developers to create fluid and complex animations with simple syntax and powerful capabilities.",
  },
  {
    name: "GSAP",
    description:
      "The GreenSock Animation Platform, a powerful JavaScript library for creating high-performance animations that work across all major browsers.",
  },
  {
    name: "Tailwind CSS",
    description:
      "A utility-first CSS framework providing low-level utility classes to build custom designs directly in your markup, enhancing efficiency and consistency.",
  },
  {
    name: "Axios",
    description:
      "A promise-based HTTP client for JavaScript, enabling easy and intuitive communication with APIs through methods like GET, POST, and DELETE.",
  },
  {
    name: "Socket.io",
    description:
      "A JavaScript library enabling real-time, bidirectional, event-based communication between web clients and servers, commonly used in chat applications and live updates.",
  },
  {
    name: "Sharp",
    description:
      "A high-performance image processing library for Node.js, used for resizing, cropping, and converting images efficiently.",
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

const FrontTechStack = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <div className="py-10">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, delay: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold">Frontend Tech Stack</h2>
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

export default FrontTechStack;
