import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "Intern",
    company: "OneRoof Technologies LLP",
    date: "2024 Oct - Dec 2024",
    responsibilities: [
      "Explaining and facilitating web development concepts.",
      "Help students with their assignments and grade them weekly.",
      "Provide support for students through their learning journey.",
    ],
  },
  {
    job: "Full-Stack Devloper Intership",
    company: "QSpider",
    date: " Mar 2024 - Aug 2024",
    responsibilities: [
  "Trained in Java, Spring Boot, Python, SQL, and Web Tech.",
  "Built REST APIs and connected databases via JPA/Hibernate.",
  "Created mini full-stack projects.",
]
  },
  {
    job: "Supply Chain/Data Operation",
    company: "Aahnik Petrolums",
    date: " May 2018 - Jan 2020",
    responsibilities: [
    "Managed inventory and monitored daily supply chain operations.",
    "Analyzed operational data using Excel and SQL to improve efficiency."
  ]
  },
];

const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;
