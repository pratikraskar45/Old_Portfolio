import SingleContactSocial from "./SingleContactSocial";
import { FaLinkedinIn } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

const ContactSocial = () => {
  return (
    <div className="flex gap-4">
      <SingleContactSocial link="https://www.linkedin.com/in/pratik-raskar-4b22b71a3/" Icon={FaLinkedinIn} />
      <SingleContactSocial link="https://github.com/pratikraskar45" Icon={FiGithub} />
      <SingleContactSocial link="https://www.instagram.com/pratik_raskar45?igsh=MXU2OXg1cG13eGV2Yg%3D%3D&utm_source=qr" Icon={FaInstagram} />
    </div>
  );
};

export default ContactSocial;
