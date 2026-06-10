import EducationCard from "./EducationCard";

const educationData = [
  {
    degree: "Full Stack Development",
    grade: "A+",
    university: "Qspider, Navi Mumbai",
    date: "Mar 2024 - Aug 2024",
    highlights: [
      "Underwent intensive training in Core Java, Advanced Java, Python, SQL, Spring Boot, and Web Technologies (HTML, CSS, JavaScript)",
      "Gained hands-on experience in building RESTful APIs using Spring Boot and integrating with databases using JPA/Hibernate",
      "Developed mini-projects to apply concepts in full-stack development and backend architecture",
      "Strengthened problem-solving skills through regular coding challenges and collaborative learning in an agile environment",
      "Worked with tools like Git, Maven, JUnit, Lombok, and Spring Data JPA to streamline development and testing",
      "Designed and implemented database models using MySQL and connected them efficiently with backend services",
      "Built scalable and maintainable backend systems using Java and Spring Boot with layered architecture",
  ],
  },
  {
    degree: "Bachelor of Technology in Mechanical Engineering",
    grade: "8.40 CGPA",
    university: "AGCE, India",
    date: "2020 – 2023",
    highlights: [
      "Studied advanced mechanical subjects including CAD/CAM, Thermodynamics, and Fluid Mechanics",
      "Designed 3D models using AutoCAD and SolidWorks as part of lab and project work",
      "Learned C and C++ programming to develop logic for embedded and automation projects",
      "Worked on final year project involving automation using CAD designs and sensor systems",
    ],
  },
  {
    degree: "Diploma in Mechanical Engineering",
    grade: "70.71%",
    university: "GPK, India",
    date: "2017 – 2022",
    highlights: [
      "Built a strong foundation in Engineering Mathematics, Applied Mechanics, and Machine Drawing",
      "Studied manufacturing processes, strength of materials, and thermal engineering",
      "Worked on industrial drawings and CNC simulation projects using AutoCAD",
      "Participated in workshops on mechanical maintenance and machine operations",
    ],
  },
  {
    degree: "Programming for Everybody (Getting Started with Python)",
    grade: "Coursera",
    university: "University of Michigan",
    date: "Nov 2023 – Jan 2024",
    highlights: [
      "Gained foundational knowledge of Python syntax and control structures",
      "Completed hands-on assignments and coding challenges",
      "Prepared for advanced Python and data science courses",
    ],
  },
  {
    degree: "Python for Data Science, AI & Development",
    grade: "Coursera",
    university: "IBM",
    date: "Nov 2023 – Jan 2024",
    highlights: [
      "Learned data handling using Python libraries like Pandas, NumPy, and Matplotlib",
      "Applied Python in real-world AI and data science contexts",
      "Built mini-projects involving data cleaning and visualization",
    ],
  },
  {
    degree: "Tools for Data Science",
    grade: "Coursera",
    university: "IBM",
    date: "Nov 2023 – Jan 2024",
    highlights: [
      "Explored essential tools like Jupyter Notebook, GitHub, and RStudio",
      "Understood the data science workflow using cloud platforms",
      "Worked with Watson Studio and open-source tools for end-to-end projects",
    ],
  },
];
const EducationGrid = () => {
  return (
    <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-6">
      {educationData.map((edu, index) => (
        <EducationCard key={index} education={edu} />
      ))}
    </div>
  );
};

export default EducationGrid;
