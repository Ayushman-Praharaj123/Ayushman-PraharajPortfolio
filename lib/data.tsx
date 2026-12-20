import type { IconType } from "react-icons";
import {
  LuBrain, LuCpu, LuCircuitBoard, LuRadar, LuActivity, LuChartLine, LuEraser,
  LuFlaskConical, LuDatabase, LuNetwork, LuScanLine, LuTrendingUp, LuHeartPulse,
  LuPlane, LuUsers,
} from "react-icons/lu";
import {
  SiPandas, SiNumpy, SiPython, SiJavascript, SiSpringboot, SiNodedotjs, SiExpress,
  SiMongodb, SiReact, SiNextdotjs, SiHtml5, SiCss, SiDocker, SiKubernetes, SiGit,
  SiGithub, SiVercel, SiNetlify, SiRailway, SiRender, SiEspressif, SiRaspberrypi,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

export const profile = {
  name: "Ayushman Praharaj",
  role: "AI & ML student researcher",
  tagline:
    "I turn real-world problems into machine learning tasks, then build the working prototype.",
  location: "Berhampur, Odisha, India",
  email: "ayushmanpraharaj85@gmail.com",
  github: "https://github.com/Ayushman-Praharaj123",
  linkedin: "https://www.linkedin.com/in/ayushman-praharaj-28985231b",
  cv: "/Ayushman-Praharaj-CV.pdf",
  summary: [
    "I am a B.Tech CSE (AI & ML) student at NIST University and a student researcher. I led the software for a defence-oriented micro-drone built with the Army Air Defence College, and built an edge-AI safety system for low-resource hospitals.",
    "I work mostly in Python, with a focus on data preparation, sensor data processing and experiment-driven iteration. I am looking for a research or applied ML internship where I can learn from senior scientists and contribute to real products.",
  ],
};

export const education = [
  {
    school: "NIST University, Berhampur",
    degree: "B.Tech, Computer Science and Engineering (AI & ML)",
    period: "2024 to 2028 (expected)",
    result: "CGPA 7.64 / 10 through the 4th semester",
  },
  {
    school: "PNUA Higher Secondary School, Chhatrapur",
    degree: "Class XII",
    period: "",
    result: "77%",
  },
];

export type Skill = { name: string; icon: IconType };
export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: "AI/ML and data",
    items: [
      { name: "Machine Learning", icon: LuBrain },
      { name: "TinyML", icon: LuCpu },
      { name: "Edge AI", icon: LuCircuitBoard },
      { name: "Sensor Fusion", icon: LuRadar },
      { name: "Kalman Filtering", icon: LuActivity },
      { name: "Moving-Median Filtering", icon: LuChartLine },
      { name: "Data Cleaning and Preparation", icon: LuEraser },
      { name: "Experimental Design", icon: LuFlaskConical },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "SQL", icon: LuDatabase },
    ],
  },
  {
    title: "Backend and full stack",
    items: [
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    title: "Deployment and tools",
    items: [
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "Netlify", icon: SiNetlify },
      { name: "Railway", icon: SiRailway },
      { name: "Render", icon: SiRender },
    ],
  },
  {
    title: "Embedded and systems",
    items: [
      { name: "ESP32", icon: SiEspressif },
      { name: "Raspberry Pi", icon: SiRaspberrypi },
      { name: "LiDAR-based Navigation", icon: LuScanLine },
      { name: "ESP-NOW Mesh Networking", icon: LuNetwork },
    ],
  },
];

export const spokenLanguages = "English, Odia and Hindi (fluent). German (A1).";

export const research = {
  title: "Student Researcher and Tech Lead, Team GUARD-X",
  org: "AI Global Innovation Center, NIST University",
  duration: "1 year",
  guide: "Guide: Prof. Amresh Kumar Mohanty",
  points: [
    "Led the software and backend architecture of GUARD-X, a defence-oriented micro-drone project, and coordinated machine learning research and model development.",
    "Worked with hardware engineers to select components that fit the size and weight limits of a 6.5 cm micro-drone.",
    "Collaborated with the Army Air Defence College (presented at the ICADS conference) and with PE Geometry, a Sweden-based aerodynamics company, to refine the prototype design.",
    "Developed IVision during a research internship at NIST University under Dr. Rajesh Kumar and Prof. Manoj Kumar Senapati, based on a requirement raised by a practising doctor.",
  ],
};

export type Project = {
  name: string;
  role: string;
  icon: IconType;
  summary: string;
  points: string[];
  tags: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Revora",
    role: "Creator",
    icon: LuTrendingUp,
    summary:
      "An AI-powered revenue recovery platform. It detects failed payments, abandoned checkouts, subscription failures and overdue invoices, then diagnoses the root cause of each one.",
    points: [
      "Selects compliant recovery actions and runs them as durable workflows.",
      "Measures the incremental revenue actually recovered.",
      "Includes real-time monitoring and a complete audit trail.",
    ],
    tags: ["AI", "Revenue recovery", "Durable workflows", "Monitoring", "Audit trail"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Ayushman-Praharaj123/Revora" }],
  },
  {
    name: "IVision",
    role: "Team member",
    icon: LuHeartPulse,
    summary:
      "Predictive, fail-safe IV infusion monitoring, built from a requirement raised by a practising doctor. It frames undetected infiltration, occlusion and over-infusion as a sensing and ML problem.",
    points: [
      "Two-tier edge system: ESP32 bedside nodes plus a Raspberry Pi gateway supporting up to 50 beds.",
      "Kalman and moving-median filtering suppress motion artifacts; load-cell and IR drop sensing are fused for flow estimation.",
      "An on-device TinyML model detects occlusion and infiltration early, with four-level alert prioritization to reduce alarm fatigue.",
      "Prototype cost is about Rs. 1,690 per bed, against Rs. 1.5 to 3 lakh for commercial smart pumps. A four-phase validation and compliance roadmap is planned.",
    ],
    tags: ["TinyML", "ESP32", "Raspberry Pi", "Kalman filter", "Sensor fusion"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Ayushman-Praharaj123/IVison" }],
  },
  {
    name: "GUARD-X BeetleDrone",
    role: "Software lead",
    icon: LuPlane,
    summary:
      "A border surveillance micro-UAV developed with the Army Air Defence College. The drone is only 6.5 cm across, so every component had to fit tight size and weight limits.",
    points: [
      "Implemented a LiDAR-based route-localization algorithm to reduce GPS dependence, adapted from the paper \u201cAntfilie: Frugal Visual Teach and Repeat on Narrow FoV Micro-Drones\u201d.",
      "Won the Best Innovation Award at the Chakravyuh 1.0 Hackathon (GIET Autonomous).",
    ],
    tags: ["Micro-UAV", "LiDAR", "Navigation", "Backend architecture"],
    links: [],
  },
  {
    name: "All Odisha Labour Union Application",
    role: "Full stack developer, client project",
    icon: LuUsers,
    summary:
      "A MERN-stack platform where migrant workers from Odisha report workplace problems directly to union administrators, so issues get acted on quickly.",
    points: [],
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    links: [],
  },
];

export const achievements = [
  "Best Innovation Award, Chakravyuh 1.0 Hackathon (GIET Autonomous), for the GUARD-X BeetleDrone.",
  "Presenter at the ICADS conference, in the Army Air Defence College collaboration on GUARD-X.",
  "Volunteer, Cloud Computing Club, NIST University.",
];
