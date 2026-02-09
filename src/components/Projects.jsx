'use client'
import Image from "next/image";
import { useState, useEffect } from "react";

const projects = [
  {
    title: "Ride Booking App",
    description:
      "A cab booking application inspired by Uber, featuring ride requests, driver-user flow, and location-based interactions. Built to understand real-world app architecture.",
    image: "/uberapp.png", // curated mock / illustrative image
  },
  
  {
    title: "Quiz Nexus",
    description:
      "An online quiz platform with student dashboards, live quizzes, rankings, and scheduled tests. Designed for scalable assessment and practice workflows.",
    image: "/nexusapp.png", // YOUR REAL SCREENSHOTS
  },
  {
    title: "VD Patil – EdTech Website",
    description:
      "A professional EdTech and coaching institute website focused on branding, program presentation, and user engagement with a clean, modern UI.",
    image: "/vdpapp.png", // YOUR REAL SCREENSHOTS
  },
  {
    title: "Chat Application",
    description:
      "A real-time chat application built using the MERN stack and Socket.IO, supporting instant messaging, user authentication, and live updates.",
    image: "/chatapp.png", // curated mock / illustrative image
  },
];



const Projects = () => {
  const [projectsPerRow, setProjectsPerRow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setProjectsPerRow(1); // mobile
      } else if (window.innerWidth < 768) {
        setProjectsPerRow(2); // sm
      } else {
        setProjectsPerRow(3); // md and up
      }
    };

    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const rows = [];
  for (let i = 0; i < projects.length; i += projectsPerRow) {
    rows.push(projects.slice(i, i + projectsPerRow));
  }

  return (
    <div
      className="
        p-1 rounded-xl bg-inherit w-full mt-[64px]
        text-text-primary 
      "
    >
      <h2 className="text-2xl font-semibold mb-6 text-projects-heading">Projects</h2>

      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`
            grid grid-cols-1 ${
              projectsPerRow === 2 ? "sm:grid-cols-2" : ""
            } ${projectsPerRow === 3 ? "md:grid-cols-3" : ""} gap-6 p-2
          `}
        >
          {row.map((project, index) => (
            <div
              key={index}
              className="
                bg-project-card-bg rounded-xl p-2 
                transition-colors duration-300
              "
            >
              <div className="rounded-lg cursor-pointer">
                <div
                  className="
                    bg-project-card-image-bg rounded-xl overflow-hidden aspect-square object-fill
                  "
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={300}
                    height={180}
                    className="object-cover w-full h-auto"
                  />
                </div>
              </div>
              <h3 className="font-semibold mt-3 text-project-card-title">{project.title}</h3>
              <p className="text-project-card-description text-sm my-3 line-clamp-3">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Projects;