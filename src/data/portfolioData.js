const portfolioData = {
  personal: {
    name: "Anthony Geoffrey",
    title: "Student Developer & Aspiring Cybersecurity Professional",
    email: "anthonygeoffrey87@gmail.com",
    phone: "0724946613",
    location: "Nairobi, Kenya",
    github: "https://github.com/AnthonyGeoffrey",
    linkedin: "https://www.linkedin.com/in/anthony-geoffrey-4293aa301/",
    portfolio: "https://anthonygeoffrey.vercel.app",
    about: "Detail-oriented Student Developer and aspiring technology professional with a strong foundation in software development, data handling, and digital systems. Combines hands-on experience in data annotation and administrative coordination with modern web development skills using React and Tailwind CSS. Passionate about building real-world solutions, particularly in cybersecurity and online safety, with a focus on solving local challenges such as scam awareness platforms. Known for strong communication, problem-solving, and adaptability in fast-paced environments.",
  },
  skills: [
    { name: "JavaScript", category: "Technical" },
    { name: "React", category: "Technical" },
    { name: "Tailwind CSS", category: "Technical" },
    { name: "HTML & CSS", category: "Technical" },
    { name: "Git & Github", category: "Tools" },
    { name: "Linux", category: "Tools" },
    { name: "Vercel", category: "Tools" },
    { name: "Data Annotation", category: "Data" },
    { name: "Responsive Design", category: "Design" },
    { name: "UI/UX Fundamentals", category: "Design" },
    { name: "Debugging", category: "Technical" },
    { name: "Problem Solving", category: "Soft" }
  ],
  experience: [
    {
      id: 1,
      role: "Data Entry & Annotator",
      company: "Africa AI Labs",
      duration: "Recent",
      details: [
        "Performed high-accuracy data annotation and labeling tasks for client datasets.",
        "Supported development of structured datasets for AI and machine learning use.",
        "Assisted in maintaining organized digital records and documentation workflows.",
        "Contributed to coordination between teams through clear communication and reporting."
      ]
    },
    {
      id: 2,
      role: "Sales Agent & Massage Chair Operator",
      company: "Independent / Contract Role",
      duration: "Previous",
      details: [
        "Promoted and sold massage chairs to walk-in customers through product demonstrations.",
        "Delivered guided massage sessions using the chairs to showcase features and benefits.",
        "Built strong customer relationships through clear communication and excellent service.",
        "Handled basic sales administration including customer follow-ups and inquiries."
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Scam Reporting & Awareness Platform",
      status: "In Progress",
      description: "A community-driven platform to report online and street scams in Kenya. Focused on improving digital trust and public awareness.",
      features: ["User-generated reports", "Location tagging", "Public discussions"],
      tech: ["React", "Supabase", "Tailwind CSS"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "Personal Portfolio Website",
      status: "Completed",
      description: "Modern, responsive personal portfolio designed to showcase technical skills, projects, and professional growth.",
      features: ["Smooth UI animations", "Responsive design", "Glassmorphism styling"],
      tech: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
      link: "https://anthonygeoffrey.vercel.app",
      github: "https://github.com/AnthonyGeoffrey"
    }
  ],
  education: [
    {
      id: 1,
      degree: "Bachelor of Science in Statistics and Programming",
      institution: "Kenyatta University",
      period: "2022 – Present",
      grade: "Undergraduate"
    },
    {
      id: 2,
      degree: "Kenya Certificate of Secondary Education (KCSE)",
      institution: "Katheka Boys Secondary School",
      period: "2018 – 2022",
      grade: "Mean Grade: B (62)"
    }
  ]
};

export default portfolioData;