import SingleSkill from "./SingleSkill";
import { FaJava } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { FaGlobe } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaCode } from "react-icons/fa";
import { SiPostgresql } from "react-icons/si";
import { SiMysql } from "react-icons/si";

const skills = [
  {
    skill: "Java",
    icon: FaJava,
  },
  {
    skill: "SpringBoot",
    icon: SiSpringboot,
  },
  {
    skill: "JSP",
    icon: FaGlobe,
  },
  {
  skill: "PostgreSQL",
  icon: SiPostgresql,
},
{
  skill: "MySQL",
  icon: SiMysql,
},
  {
    skill: "Python",
    icon: FaPython,
  },
  {
    skill: "Django",
    icon: FaCode,
  },
  {
    skill: "HTML",
    icon: FaHtml5,
  },
  {
    skill: "CSS",
    icon: FaCss3Alt,
  },
  {
    skill: "JavaScript",
    icon: IoLogoJavascript,
  },
  {
    skill: "ReactJS",
    icon: FaReact,
  },
  
  
  
];

const AllSkillsSM = () => {
  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-12 my-12">
      {skills.map((item, index) => {
        return (
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.7 }}
            key={index}
            className="flex flex-col items-center"
          >
            <item.icon className="text-7xl text-orange" />
            <p className="text-center mt-4">{item.skill}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AllSkillsSM;
