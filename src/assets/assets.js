import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.avif';
import projectImg1 from '../assets/project1.avif';
import projectImg2 from '../assets/project2.avif';
import projectImg3 from '../assets/project3.avif';
import projectImg4 from '../assets/project4.avif';
import projectImg5 from '../assets/project5.avif';
import projectImg6 from '../assets/project6.avif';
import { FaCodeBranch, FaLandMineOn, FaMicrosoft } from 'react-icons/fa6';
import { code } from 'framer-motion/client';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Front-End Development',
    icon: FaReact,
    description: '',
    tags: ['React', 'jQuery', 'JavaScript']
  },
   {
    title: 'Languages',
    icon: FaCode,
    description: '',
    tags:  ['HTML', ' Css/SaSS', 'JavaScript', 'jQuery']

    },
  {
    title: 'Technologies',
    icon: FaLightbulb,
    description: 'Ul related',
    tags: ['Tailwind css', 'Materialize css', 'Material Ul', 'Chakra Ul','Bootstrap' ]
  },
  {
    title: 'Technologies',
    icon: FaLandMineOn,
    description: 'Front-End Related',
    tags: ['React Js', 'Next Js ', ' Redux', 'Redux Toolkit','Graph Ql','Context API']
  },
  {
    title: 'Tools',
    icon: FaTools,
    description: 'Code Related',
    tags: ['VS code', 'npm', 'yarn', 'git','jira','Trello','Vercel']
  },
  {
    title: 'Software',
    icon: FaMicrosoft,
    description: 'Design Related',
    tags: ['Figma','Adobe XD','Illustrator','Adobe Photoshop']
  }
];



export const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["React", "Node.js", "Tailwind CSS", "javaStripe"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "orebii.vercel.app/",
    code: "orebii.vercel.app/",
  },
  {
    title: "Careox",
    description: "A productivity application with drag-and-drop functionality and real-time updates.",
    image: projectImg2,
    tech: [ "Firebase", "Tailwind CSS", "javaStripe"],
    icons: [FaReact, FaFire, FaCloud , FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description:"A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg3,
    tech: ["React ", "GraphQL", "Tailwind CSS", "javaStripe"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Emnei Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with support.",
    image: projectImg4,
    tech: [ "Tailwind CSS", "Framer Motion", "React"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  // {
  //   title: "Chat App",
  //   description: "A real-time chat application with group messaging, emojis, and file sharing.",
  //   image: projectImg5,
  //   tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
  //   icons: [FaReact, FaNodeJs, FaDatabase ],
  //   demo: "#",
  //   code: "#",
  // },
  // {
  //   title: "AI Image Generator",
  //   description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
  //   image: projectImg6,
  //   tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
  //   icons: [FaRobot, FaReact, FaCloud],
  //   demo: "#",
  //   code: "#",
  // }
];

// 
export const workData = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    duration: "2020 - Present",
    description:
      "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
    color: "purple"
  },
  {
    role: "Web Developer",
    company: "Digital Solutions LLC",
    duration: "2018 - 2020",
    description:
      "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
    color: "pink"
  },
  {
    role: "Junior Developer",
    company: "StartUp Ventures",
    duration: "2016 - 2018",
    description:
      "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
    color: "blue"
  }
];
