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

const AllSkills = () => {
  return (
    <div>
      <div className="flex items-center justify-center relative gap-2 max-w-[1200px] mx-auto">
        {skills.map((item, index) => {
          return (
            <motion.div
              variants={fadeIn("up", `0.${index}`)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0 }}
              key={index}
            >
              <SingleSkill
                key={index}
                text={item.skill}
                imgSvg={<item.icon />}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AllSkills;
