const badge = id => `https://www.credly.com/badges/${id}`
export default {
  name: 'Naveen Raj K',
  role: 'Full stack developer',
  headline: 'I build web apps from the interface to the database.',
  about: 'AI & ML undergraduate at St. Joseph’s College of Engineering, Chennai (B.Tech, expected May 2028, CGPA 8.14). I work across front end, back end and cloud, with internship experience building REST APIs, role-based systems and Firebase apps.',
  email: 'knaveenraj725@gmail.com',
  github: 'https://github.com/naveen4-code',
  linkedin: 'https://www.linkedin.com/in/naveen-raj-karthi',
  resume: '/Naveen_Raj_K_Resume.pdf',
  skills: [
    { group: 'Front end', items: 'HTML5, CSS3, JavaScript, React.js, Vue.js, Tailwind CSS' },
    { group: 'Back end', items: 'Node.js, Express.js, Flask, Java Servlets, REST APIs' },
    { group: 'Data and cloud', items: 'MySQL, MongoDB, Firebase, AWS' },
    { group: 'Languages and tools', items: 'Java, Python, C, Git, GitHub, Postman' }
  ],
  projects: [
    { title: 'Geo-Tagged Fish Logger', tech: 'PWA, Firebase, AI', description: 'Lets fishermen log catches with GPS location and photos, with AI species identification.', image: '/img/geo_fish_logger.png', link: 'https://geo-tagged-fish-catcher.web.app' },
    { title: 'AI Flood Monitoring System', tech: 'Python, Flask, ML, IoT', description: 'Analyzes environmental and sensor data to predict flood risk in real time and give early warnings. Reported 96% prediction accuracy.', image: '', link: '' },
    { title: 'Hostel Management System', tech: 'HTML, CSS, JavaScript, Database', description: 'Room allocation, student records and fee tracking with role-based access.', image: '', link: '' }
  ],
  experience: [
    { role: 'Backend Developer Intern', company: 'Sky Hostings', period: 'Jun 2026 – Jul 2026', details: 'Built and maintained backend services and REST APIs.' },
    { role: 'Full Stack Developer Intern', company: 'Big-Si-Bucks Innovation', period: 'Dec 2025 – Jan 2026', details: 'Led the team building a Hostel Management System.' },
    { role: 'Full Stack Developer Intern', company: 'Unified Mentor', period: 'Jun 2025 – Jan 2026', details: 'Completed 8+ basic and 3+ advanced full stack projects.' },
    { role: 'Cloud Computing Intern', company: 'Pinnacle Labs', period: 'Jun 2025 – Jul 2025', details: 'Built a cloud bus ticketing system and an attendance system with Firebase.' }
  ],
  certifications: [
    ['AWS Certified Cloud Practitioner (CLF-C02)','Amazon Web Services, valid Jun 2026 to Jun 2029','cert_aws_clf_c02.png','https://aws.amazon.com/verification'],
    ['AWS Cloud Quest: Cloud Practitioner','AWS','blob.png',badge('83eeee3f-9652-4d3f-89f4-7a77f66e34eb/public_url')],
    ['AWS Academy Cloud Foundations','AWS Academy','cert_aws_foundations.jpg',badge('7d587627-8b07-4d12-bf63-3c5f81f1364d')],
    ['AWS Generative AI Foundations','AWS Academy','cert_aws_ai.jpg',badge('dda141b1-7279-42ef-b2d1-2b35689d82b9')],
    ['Python for Data Science','NPTEL, Elite, score 68','cert_nptel_python.jpg',''],
    ['Demystifying Networks','NPTEL, Elite, score 63','cert_nptel_networks.jpg',''],
    ['Java Essentials','Cisco','cert_java_cisco.jpg',badge('56581a0c-5119-43a6-a7c3-a78fc8e4ad0e')],
    ['Networking Basics','Cisco','cert_networking_cisco.jpg',badge('f764f1ff-9977-4aaf-8ac1-f0153ce3139c')],
    ['Linux Unhatched','Cisco','cert_linux_unhatched.jpg',badge('447a8524-cb44-40c8-840a-98869f2b7e4c')],
    ['Fundamentals of Java Programming','Board Infinity','cert_java_boardinfinity.jpg','']
  ].map(([title, issuer, img, link]) => ({ title, issuer, image: '/img/' + img, link }))
}
