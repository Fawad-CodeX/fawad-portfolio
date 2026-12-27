// Edit this file to change what the site says.
export const profile = {
  name: 'Fawad',
  email: 'f2023065170@umt.edu.pk',
  role: 'Software Engineering student',
  school: 'University of Management and Technology, Lahore',
}

export const projects = [
  { id: 'intelligence', title: 'AI decision support platform', kind: 'Final Year Project',
    line: 'Upload business data and get predictions, anomaly alerts, explanations and a chatbot to question it.',
    stack: ['React', 'ASP.NET Core', 'FastAPI', 'PostgreSQL'],
    did: ['Analysis, prediction and anomaly detection on uploaded data', 'AI-written insights and recommendations', 'Chat interface for asking questions about the data', 'Built and debugged across eight milestones'] },
  { id: 'autorepair', shot: true, title: 'AutoRepair ERP', kind: 'Team project',
    line: 'A workshop management system covering customers, vehicles, job orders, inventory, invoicing and payroll.',
    stack: ['ASP.NET Core MVC', 'ADO.NET', 'Entity Framework', 'Figma'],
    did: ['Role-based access for owner, advisor, mechanic and admin', 'Screen designs in Figma before development', 'Responsive layout across five breakpoints'] },
  { id: 'fawry', shot: true, title: 'Zadak Fawry redesign', kind: 'Client work',
    line: 'A faster, clearer shopping journey for a Saudi grocery delivery app.',
    stack: ['React', 'TypeScript', 'tRPC', 'GSAP', 'Lottie'],
    did: ['Home, search, cart, checkout and order tracking screens', 'Buy Again and saved shopping list for repeat orders', 'Free-delivery progress bar in the basket', 'English and Arabic language toggle'] },
  { id: 'arcade', title: 'Nexus Arcade', kind: 'Game project',
    line: 'A collection of single and multiplayer mini-games where an AI steps in when a second player is missing.',
    stack: ['JavaScript', 'Game logic', 'AI opponents'],
    did: ['Quick-play party mini-games', 'Computer opponent for two-player modes', 'Light and dark mixed interface'] },
  { id: 'qa', title: 'UI QA agent', kind: 'Developer tool',
    line: 'Checks web pages for interface problems. Free, runs locally and needs no API key.',
    stack: ['Python', 'Playwright', 'Flask'],
    did: ['DOM checks driven by Playwright', 'Web front end in Flask'] },
  { id: 'cinebase', title: 'CineBase', kind: 'Coursework',
    line: 'A movie database explorer written with plain ADO.NET and no ORM.',
    stack: ['ASP.NET Core MVC', 'ADO.NET', 'SQL'],
    did: ['Browse and explore a movie database', 'Hand-written data access layer'] },
  { id: 'webqa', shot: true, title: 'WebQA Pro', kind: 'Web tool',
    line: 'Audits a live web page and checks its copy against an approved content brief.',
    stack: ['Lovable', 'React'], did: ['Fetches a page by URL', 'Compares it with the pasted brief'] },
  { id: 'scs', shot: true, title: 'SCS Digital', kind: 'Agency website',
    line: 'An animated site for an AI, software and marketing agency.',
    stack: ['Lovable', 'React', 'GSAP'], did: ['Cinematic hero and scroll animation', 'Services, process, work and pricing sections'] },
  { id: 'amin', title: 'Amin Institute', kind: 'Live website', url: 'https://v0-amin-institute-website.vercel.app',
    line: 'A website for an institute, built with v0 and hosted on Vercel.',
    stack: ['v0', 'Next.js', 'Vercel'], did: ['Deployed and live'] },
  { id: 'hospital', title: 'Hospital management system', kind: 'Live website', url: 'https://v0-hospital-management-system-pi-wine.vercel.app',
    line: 'A hospital management web app, built with v0 and hosted on Vercel.',
    stack: ['v0', 'Next.js', 'Vercel'], did: ['Deployed and live'] },
]

export const skills = {
  All: [],
  Backend: ['C#', 'ASP.NET Core', 'ADO.NET', 'Entity Framework', 'Python', 'FastAPI', 'Flask', 'REST APIs'],
  Frontend: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Motion', 'Three.js', 'React Native (Expo)'],
  'AI and data': ['NLP', 'Deep learning', 'Keras', 'NumPy', 'PostgreSQL'],
  'Design and QA': ['Figma', 'Playwright', 'White and black box testing'],
}

export const journey = [
  { title: 'Software Engineering at UMT', text: '6th semester: software construction, quality engineering, information security, deep learning and NLP.' },
  { title: 'Internship: reading a large codebase', text: 'Tracing features end to end through a Clean Architecture ASP.NET Core system with CQRS and MediatR.' },
  { title: 'Final Year Project', text: 'Bringing React, ASP.NET Core and a Python AI service together in one product.' },
  { title: 'Client and side projects', text: 'Interface redesigns, games, mobile apps and testing tools.' },
]
