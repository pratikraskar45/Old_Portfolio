import ProjectsText from "./ProjectsText";
import SingleProject from "./SingleProject";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { image } from "framer-motion/client";

const projects = [
  {
    name: "Counsellor App",
    year: "May2025",
    align: "right",
    image: "../../public/images/website-img-1.jpg",
    link: "https://github.com/pratikraskar45/CounsellorAppServiceApplication",
  },
  {
    name: "Hospital Managment System",
    year: "Jan 2024",
    align: "left",
    image: "../../public/images/hospital.png",
    link: "https://github.com/pratikraskar45/Hospital_managment_system",
  },
  {
    name: "Tattvabiz Organic Farming",
    year: "May2025",
    align: "right",
    image: "../../public/images/tattbiz.png",
    link: "https://github.com/pratikraskar45/Tattvabiz_Organic_Farming",
  },
  {
    name: "Student Management System",
    year: "June 2024",
    align: "left",
    image: "../../public/images/student.png",
    link: "https://github.com/pratikraskar45/Student_Managment_System",
  },
  {
    name: "TO-DO",
    year: "Jan2025",
    align: "right",
    image: "../../public/images/todo.png",
    link: "https://github.com/pratikraskar45/todo",
  },
  {
    name: "Hotel Managment System",
    year: "Sep2024",
    align: "left",
    image: "../../public/images/hotel.webp",
    link: "https://github.com/pratikraskar45/Hotel-Managment-System",
  },
   {
    name: "E-commerce ",
    year: "Nov 2024",
    align: "right",
    image: "../../public/images/project.png",
    link: "https://github.com/pratikraskar45/E-Commerce_Django",
  },
  {
    name: "Restaurant Website",
    year: "Sep2024",
    align: "left",
    image: "../../public/images/project2.jpg",
    link: "https://github.com/pratikraskar45/WebTech_restaurant_project",
  },
];

const ProjectsMain = () => {
  return (
    <div id="projects" className="max-w-[1200px] mx-auto px-4">
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
      >
        <ProjectsText />
      </motion.div>
      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
        {projects.map((project, index) => {
          return (
            <SingleProject
              key={index}
              name={project.name}
              year={project.year}
              align={project.align}
              image={project.image}
              link={project.link}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProjectsMain;
