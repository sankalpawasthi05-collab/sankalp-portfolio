// SIRF YE FILE EDIT KARNI HAI. Jahan [..] likha hai wahan apni detail daalo.
export const profile = {
  name: "SANKALP SHEKHAR AWASTHI",
  roles: ["Software Developer", "Full Stack Developer"],
  intro: "B.Tech CSE student at UPES. Mujhe web apps banana aur problems solve karna pasand hai.",
  photo: "/port_pic.jpeg",        // public/ me apni photo daalo, e.g. "/photo.jpg"
  resume: "/resume.pdf",      // public/resume.pdf ko apne resume se replace karo
  email: "sankalpawasthi05@gmail.com",
  github: "https://github.com/sankalpawasthi05-collab",
  linkedin: "https://www.linkedin.com/in/sankalp-shekhar-awasthi-16ba533a6/",
  formKey: "",                // web3forms.com se free access key (khali = email app khulega)
};

export const about = {
  text: "Computer Science undergraduate at UPES, passionate about software development, building impactful applications, and solving real-world problems through technology.",

  objective: "Aspiring Software Engineer focused on building efficient solutions, contributing to meaningful projects, and growing as a developer.",

  interests: [
    "Software Development",
    "Full Stack Development",
    "Data Structures & Algorithms",
    "Backend Engineering",
    "Problem Solving"
  ],
};

// Sirf wahi skill rakho jo interview me explain kar sakte ho
export const skills = {
  Programming: ["C++", "Java", "JavaScript"],
  Frontend: ["HTML", "CSS", "React", "Tailwind"],
  Backend: ["Node.js", "Express"],
  Tools: ["Git", "GitHub", "VS Code"],
};

export const projects = [
  // {
  //   title: "[Project 1 naam]",
  //   description: "[Kya problem solve karta hai, tumne kya banaya, result kya raha]",
  //   tech: ["React", "Node.js", "Express"],
  //   image: "/project.svg",     // screenshot public/ me daalo, e.g. "/p1.png"
  //   live: "",                  // link khali ho to button nahi dikhega
  //   github: "https://github.com/your-username",
  // },
  // {
  //   title: "[Project 2 naam]",
  //   description: "[Short description]",
  //   tech: ["HTML", "CSS", "JavaScript"],
  //   image: "/project.svg",
  //   live: "",
  //   github: "https://github.com/your-username",
  // },
  {
  title: "Personal Portfolio",
  description: "Responsive portfolio with scroll animations and a contact form.",
  tech: ["React", "Tailwind", "Vite"],
  image: "/portfolioss.jpeg",
  live: "https://sankalp-portfolio-steel.vercel.app",
  github: "https://github.com/sankalpawasthi05-collab/sankalp-portfolio",
},
];

export const experience = [
  {
    title: "AI Agents Intern — Build Together",
    time: "[Start Month Year – End Month Year]",
    points: [
      "Contributed to application development using Frappe and ERPNext.",
      "Worked on React Admin Portal integration and Careers module development.",
      "Gained hands-on experience with real-world development workflows in a remote team."
    ],
  },
];

export const education = [
  {
    title: "B.Tech Computer Science, UPES",
    time: "2024 - 2028",
    points: [ "Coursework: DSA, OOP, DBMS, OS, Computer Networks"],
  },
  { title: "Class XII, BNSD Shiksha Niketan Inter College", time: "2023", points: ["Score: 93%"] },
];
