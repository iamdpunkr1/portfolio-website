import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/chatSupport.png";
import rmtdevImg from "@/public/signiant.png";
import wordanalyticsImg from "@/public/expense.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "B.Tech in Information Technology",
    location: "Guwahati, Assam, India",
    description:
      "Graduated with a B.Tech in Information Technology from Gauhati University with a CGPA of 8.06.",
    icon: React.createElement(LuGraduationCap),
    date: "2020 - 2023",
  },
  {
    title: "Programmer Analyst Trainee",
    location: "Techvariable, Guwahati",
    description:
      "Trained at TechVariable, developing skills in ReactJS, TypeScript, and TailwindCSS, and implemented a countdown timer and frontend design projects.",
    icon: React.createElement(CgWorkAlt),
    date: "2023",
  },
  {
    title: "Full Stack Developer",
    location: "Alegralabs, Guwahati",
    description:
      "Currently working at AlegraLabs, developing a remote desktop screen-sharing app, agent chat support system, and a responsive dual-language website using NextJS, ReactJS, and other technologies.",
    icon: React.createElement(FaReact),
    date: "2024 - present",
  },
] as const;

export const projectsData = [
  {
    title: "Alegra Chat Support",
    description:
      "A real-time chat system for websites, with a vanilla JS client panel, a ReactJS agent panel, and Redis for caching.",
    tags: ["ReactJS", "JavaScript", "Redis", "TailwindCSS", "MongoDB", "NodeJS"],
    imageUrl: corpcommentImg,
  },
  {
    title: "SigniantTech",
    description:
      "Developed a fully responsive, dual-language (German and English) tech company website with engaging animations, using Next.js and Nodemailer for contact form handling.",
    tags: ["NextJS", "ReactJS", "NodeJS", "TailwindCSS"],
    imageUrl: rmtdevImg,
  },
  {
    title: "Expense Tracker",
    description:
      "A cross-platform mobile app for tracking daily and group expenses, built with React Native, NodeJS, ExpressJS, and MongoDB.",
    tags: ["React-Native", "NodeJS", "ExpressJS", "MongoDB", "NativeWind"],
    imageUrl: wordanalyticsImg,
  },
  {
    title: "AEI Attendance",
    description:
      "An online attendance system for college faculty to manage attendance and generate reports, with student access to records and schedules, built using Firebase and MaterializeCSS.",
    tags: ["HTML", "CSS", "JavaScript", "MaterializeCSS", "Firebase"],
    imageUrl: wordanalyticsImg,
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "React-Native",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Redis",
  "TailwindCSS",
  "Redux",
  "Socket.IO",
  "WebRTC",
  "Electron",
  "Git",
  "C++",
  "Java",
  "Python",
  "Rust",
  "Photoshop",
] as const;