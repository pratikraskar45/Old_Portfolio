import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-cyan mb-10">About Me</h2>
      <p>
  I’m Pratik, a backend-focused Full Stack Developer with a strong command of server-side 
  technologies and data processing. My core expertise lies in developing scalable and 
  secure applications using Spring Boot, Advanced Java, and Python. I have practical experience 
  building RESTful APIs, managing relational databases like MySQL and PostgreSQL, and applying 
  frameworks such as Django for rapid backend development. I also work with data analysis libraries 
  like NumPy and Pandas, enabling me to integrate data-driven features into backend systems. With a 
  passion for writing clean, maintainable code and solving complex backend challenges, I continuously 
  strive to improve performance, security, and architecture in every project I work on.
</p>

      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-white hover:text-cyan transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
