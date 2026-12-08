// ============================================================
//  All the text of the website is in this file.
//  To change the website: use the Admin panel (press Ctrl two times),
//  click "Copy data.js" and paste it here on GitHub.
// ============================================================
const siteData = {
  dataVersion: 2,

  name: "Pandav Jemin",
  role: "Java Full Stack Developer",
  roles: ["Java Full Stack Developer", "Spring Boot Developer", "React Developer", "600+ Problems Solved on LeetCode"],
  intro: "I am an M.Sc. IT student from Surat, Gujarat. I build web applications using Java, Spring Boot and React, and I like solving problems with data structures and algorithms.",

  stats: [
    { value: "600+", label: "LeetCode problems solved" },
    { value: "6 months", label: "Full stack internship" },
    { value: "3", label: "Full stack projects" },
    { value: "7.78", label: "B.Sc. IT CGPA (out of 10)" }
  ],

  about: "I am an aspiring software engineer with a good base in Java, data structures and algorithms, Spring Boot, React and SQL. I am doing my M.Sc. in Information Technology and I want to work in a team where I can build good quality software and keep learning.",
  aboutInfo: [
    { label: "Location", value: "Surat, Gujarat, India" },
    { label: "Studying", value: "M.Sc. IT at LJ University, Ahmedabad" },
    { label: "Internship", value: "Java Full Stack Developer Intern at Jiya Software" }
  ],

  education: [
    { years: "2026 - 2028 (Expected)", title: "M.Sc. in Information Technology", place: "LJ University, Ahmedabad, Gujarat", grade: "" },
    { years: "2023 - 2026", title: "B.Sc. in Information Technology", place: "Vidhyadeep Institute of Computer and Information Technology (VICAIT), Surat", grade: "Overall CGPA: 7.78 / 10" }
  ],

  experience: [
    {
      period: "November 2025 - April 2026",
      title: "Java Full Stack Developer Intern",
      place: "Jiya Software, Surat",
      points: [
        "Developed and maintained Spring Boot REST APIs for different modules.",
        "Built responsive React.js pages and connected them with the backend APIs.",
        "Used Git and GitHub with the development team.",
        "Helped in debugging, testing and deployment of web applications."
      ]
    }
  ],

  skills: [
    { title: "Programming Languages", items: "Java, JavaScript, Python, C, PHP" },
    { title: "Backend", items: "Spring Boot, REST APIs, Hibernate/JPA, Microservices, JWT Authentication, Maven" },
    { title: "Frontend", items: "React.js, HTML5, CSS3, Bootstrap, Tailwind CSS" },
    { title: "Databases", items: "PostgreSQL, MySQL, SQL, Database Design" },
    { title: "Tools and Platforms", items: "Git, GitHub, Linux, Docker, Postman, IntelliJ IDEA, VS Code" },
    { title: "Cloud and DevOps", items: "AWS, CI/CD" },
    { title: "Core Subjects", items: "Data Structures and Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, System Design" }
  ],

  projects: [
    {
      title: "CareerLink Job Portal System",
      description: "A full-stack job portal where job seekers and employers can connect. It has secure login and separate dashboards for each role.",
      points: ["React pages and Spring Boot REST APIs for job posting and applications.", "PostgreSQL and MySQL tables for users, resumes and jobs."],
      tech: "Java, Spring Boot, React, PostgreSQL, MySQL, HTML, CSS",
      link: "https://github.com/JeminPandav",
      live: ""
    },
    {
      title: "Aurora Stays Hotel Management System",
      description: "A hotel booking application. Users can see rooms, check availability, get the price for their dates and download an invoice.",
      points: ["Admin dashboard to manage branches, rooms and bookings.", "Reports for hotel data."],
      tech: "Java, Spring Boot, React, PostgreSQL, MySQL, HTML, CSS",
      link: "https://github.com/JeminPandav",
      live: ""
    },
    {
      title: "FinTrack Finance Management System",
      description: "A personal finance app to track accounts, income and expenses, see transaction history and download ledger reports.",
      points: ["Password encryption and OTP login.", "UPI verification simulator and a dashboard with a neon style design."],
      tech: "Java, Spring Boot, React, PostgreSQL, MySQL, HTML, CSS",
      link: "https://github.com/JeminPandav",
      live: ""
    }
  ],

  achievements: [
    { title: "LeetCode Skill Badges", issuer: "LeetCode", date: "", description: "Badges in SQL, Mathematics, Data Navigation and Architecture.", link: "https://leetcode.com/u/Jemin_1111/" },
    { title: "50 Days Badge 2026", issuer: "LeetCode", date: "2026", description: "Kept a 50 day problem solving streak.", link: "https://leetcode.com/u/Jemin_1111/" },
    { title: "Top SQL 50 Study Plan", issuer: "LeetCode", date: "", description: "Completed the full Top SQL 50 study plan.", link: "https://leetcode.com/u/Jemin_1111/" },
    { title: "600+ DSA Problems Solved", issuer: "LeetCode", date: "", description: "Solved more than 600 data structures and algorithms problems.", link: "https://leetcode.com/u/Jemin_1111/" },
    { title: "Team Lead, Java Full Stack Internship", issuer: "Jiya Software", date: "Nov 2025 - Apr 2026", description: "Led a development team during a 6 month internship.", link: "" },
    { title: "Full Stack Hackathon", issuer: "", date: "", description: "Took part in a hackathon on full stack project development.", link: "" }
  ],

  email: "pandavjemin4@gmail.com",
  phone: "+91 7622013730",
  location: "Surat, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/pandav-jemin-ba9a29308",
  github: "https://github.com/JeminPandav",
  leetcode: "https://leetcode.com/u/Jemin_1111/",

  // Admin password. It is saved as a hash (not as normal text).
  // Do not edit this by hand. Set your own password from the Admin panel.
  adminHash: "a7ab8d7dc2838ee6207dde33bbe031d2806a21737db44937fe79c7c40b68c4ff"
};
