import { motion } from "framer-motion";

const EducationCard = ({ education }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="border-2 border-orange p-6 rounded-xl shadow-md bg-[#1e1e1e]"
    >
      <h3 className="text-cyan text-2xl font-bold mb-1">{education.degree}</h3>
       <p className="text-lg text-green text-2xl font-bold">{education.grade}</p>
      <p className="text-orange text-lg font-medium">{education.university}</p>
      <p className="text-lightGrey text-sm italic mb-3">{education.date}</p>
      <ul className="list-disc pl-5 text-lightGrey">
        {education.highlights.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
};

export default EducationCard;
