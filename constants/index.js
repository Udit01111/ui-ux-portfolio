import project3 from "@/public/Atlanz.png";
import project1 from "@/public/Frame 2.jpg";
import project2 from "@/public/fruit.jpg";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

// constants/navigation.js
export const NAV_ITEMS = [
  { label: "Explore", href: "https://portfolio-six-nu-45.vercel.app/" },
  { label: "Work", href: "/#works" },
  { label: "Skills", href: "/#skills" },
  // { href: "#about", label: "About" },
  // { href: "#highlights", label: "Highlights" },
  // { href: "#works", label: "Works" },
  // { href: "#skills", label: "Skills" },
  // { href: "#contact", label: "Contact" },
];

export const BRAND_NAME = "Shaswat";

export const PROJECTS = [
  {
    name: "FarmPe",
    image: project1,
    href: "https://www.behance.net/gallery/235258515/FarmPe",
  },
  {
    name: "Fruity Rush",
    image: project2 ,
    href: "https://www.behance.net/gallery/235301137/Fruit-Carousal",
  },
  {
    name: "Atlanz Mobility",
    image: project3,
    href: "https://atlanz.in/",
  },
  // {
  //   name: "project4",
  //   image: project4,
  //   href: "https://www.google.com/",
  // },
  // {
  //   name: "Project5",
  //   image: project5,
  //   href: "https://www.google.com/",
  // },
  // {
  //   name: "project6",
  //   image: project6,
  //   href: "https://www.google.com/",
  // },
];

export const SOCIAL_LINKS = [
  {
    id: 1,
    label: "GitHub",
    href: "https://github.com/Udit01111",
    icon: <FaGithub className="text-2xl text-white" />,
  },
  {
    id: 2,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/udit011/",
    icon: <FaLinkedinIn className="text-2xl text-white" />,
  },
  {
  id: 3,
  label: "LeetCode",
  href: "https://leetcode.com/u/Udit0001/", 
  icon: (
    <img
      src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg"
      alt="LeetCode"
      className="w-6 h-6 invert" 
    />
  ),
},
  
  {
      id: 4,
    label: "Email",
    href: "mailto:udit40115@gmail.com",
    icon: <MdEmail className="text-2xl text-white" />,
  },
  
{
    id: 5,
    label: "Twitter",
    href: "#",
    icon: <FaXTwitter className="text-2xl text-white" />,
  },
];
