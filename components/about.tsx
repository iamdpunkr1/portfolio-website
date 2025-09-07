"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
    ref={ref}
    className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
    initial={{ opacity: 0, y: 100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.175 }}
    id="about"
  >
    <SectionHeading>About me</SectionHeading>
    <p className="mb-3">
      After earning a B.Tech in{" "}
      <span className="font-medium">Information Technology</span> from Gauhati University and a Diploma in Computer Engineering, I pursued my passion for programming. I honed my skills through hands-on experience and projects, mastering{" "}
      <span className="font-medium">full-stack web development</span>.{" "}
      <span className="italic">My favorite part of programming</span> is the
      problem-solving aspect. I <span className="underline">love</span> the
      feeling of finally figuring out a solution to a problem. My core stack
      is{" "}
      <span className="font-medium">
        React, Next.js, Node.js, and MongoDB
      </span>
      . I am also proficient in TypeScript, TailwindCSS, and Redux Toolkit, and familiar with technologies like Electron, MySQL, and Redis. I am always looking to
      learn new technologies. I am currently working as a{" "}
      <span className="font-medium">Full Stack Developer</span> at AlegraLabs and open to new opportunities.
    </p>

    <p>
      <span className="italic">When I'm not coding</span>, I enjoy exploring
      new technologies, watching tech tutorials, and experimenting with side projects. I also enjoy{" "}
      <span className="font-medium">learning new things</span>. I am currently
      diving into{" "}
      <span className="font-medium">rust programming and system design</span>. I'm also
      practicing my skills in Figma for creative design.
    </p>
  </motion.section>
  );
}
