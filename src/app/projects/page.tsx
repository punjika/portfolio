'use client';

import { motion } from 'framer-motion';
import { Sun, Moon, Home, Mail, Copy, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ParticlesBackground from '@/components/ParticlesBackground';
import Link from 'next/link';
import { useTheme } from '@/components/theme/ThemeProvider';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';

export default function ProjectsPage() {
  const { darkMode, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const projects = [
    {
      title: 'E-Commerce Application',
      description:
        'Full-featured e-commerce platform with product catalog, shopping cart, user authentication, and payment integration.',
      tech: 'React, Node.js, MongoDB, Express',
      link: 'https://github.com/Shivansh7a8/Ecomerce_Task',
      demoLink: '#'
    },
    {
      title: 'Pharmacy Management',
      description:
        'A comprehensive pharmacy management system built to streamline inventory, sales, and customer management operations.',
      tech: 'Java, Spring Boot, MySQL',
      link: 'https://github.com/Shivansh7a8/Pharmacy-Management',
      demoLink: '#'
    },
    {
      title: 'Library Management System',
      description:
        'Database Project developed using PHP and MySQL database concepts, employing the XAMPP server to manage library resources.',
      tech: 'PHP, MySQL, XAMPP',
      link: '#',
      demoLink: '#'
    },
    {
      title: 'Botanic Image Analyzer',
      description:
        'A deep learning-based web app that identifies plant species from leaf images using image processing and neural networks.',
      tech: 'Deep Learning, Python, Flask, CNN',
      link: '#',
      demoLink: '#'
    },
    {
      title: 'Employee Management System',
      description:
        'Full Stack Java project built using Spring Boot, Thymeleaf, and Bootstrap to manage employee records and operations.',
      tech: 'Spring Boot, Thymeleaf, Bootstrap, MySQL',
      link: '#',
      demoLink: '#'
    },
    {
      title: 'AI-Based Resume Screening',
      description:
        'Intelligent resume screening application using AI and machine learning to automate candidate evaluation and ranking process.',
      tech: 'Python, Machine Learning, NLP, Flask',
      link: 'https://github.com/Shivansh7a8/AI-based-resume-screening',
      demoLink: '#'
    },
    {
      title: 'Oasis Infobyte Project 1',
      description:
        'Data science project completed during Oasis Infobyte internship, implementing machine learning algorithms and data analysis techniques.',
      tech: 'Python, Machine Learning, Data Analysis',
      link: 'https://github.com/Shivansh7a8/oibsip_1',
      demoLink: '#'
    },
    {
      title: 'Oasis Infobyte Project 2',
      description:
        'Advanced data science project focusing on predictive modeling and statistical analysis using Python libraries.',
      tech: 'Python, NumPy, Pandas, Scikit-learn',
      link: 'https://github.com/Shivansh7a8/oibsip_2',
      demoLink: '#'
    },
    {
      title: 'Oasis Infobyte Project 3',
      description:
        'Data visualization and analytics project utilizing modern Python libraries for insights and data storytelling.',
      tech: 'Python, Matplotlib, Seaborn, Data Visualization',
      link: 'https://github.com/Shivansh7a8/oibsip_3',
      demoLink: '#'
    },
    {
      title: 'TXON Project 1',
      description:
        'Web development project completed during TXON internship, showcasing front-end development skills and responsive design.',
      tech: 'HTML5, CSS, JavaScript, Bootstrap',
      link: 'https://github.com/Shivansh7a8/TXON_01',
      demoLink: '#'
    },
    {
      title: 'TXON Project 2',
      description:
        'Interactive web application featuring dynamic content and modern UI/UX design principles developed during TXON internship.',
      tech: 'HTML5, CSS3, JavaScript, Responsive Design',
      link: 'https://github.com/Shivansh7a8/TXON_02',
      demoLink: '#'
    },
    {
      title: 'TXON Project 3',
      description:
        'Advanced front-end project implementing best practices in web development and cross-browser compatibility.',
      tech: 'HTML5, CSS, JavaScript, Bootstrap Framework',
      link: 'https://github.com/Shivansh7a8/TXON_03',
      demoLink: '#'
    },
    {
      title: 'Star Wars Episodes',
      description:
        'Interactive web application showcasing Star Wars episodes with dynamic content, API integration, and engaging user interface.',
      tech: 'HTML5, CSS, JavaScript, API Integration',
      link: 'https://github.com/Shivansh7a8/StarwarsEpisodes',
      demoLink: '#'
    },
    {
      title: 'Encryption Application',
      description:
        'Secure encryption and decryption tool implementing various cryptographic algorithms for data protection and privacy.',
      tech: 'Python, Cryptography, Security',
      link: 'https://github.com/Shivansh7a8/Encryption',
      demoLink: '#'
    },
    {
      title: 'Summer Olympics Analysis',
      description:
        'Data analysis project exploring Summer Olympics historical data with visualizations, statistics, and insights.',
      tech: 'Python, Pandas, Matplotlib, Data Analysis',
      link: 'https://github.com/Shivansh7a8/Summer-Olympics-',
      demoLink: '#'
    },
    {
      title: 'Inventory Management System',
      description:
        'Comprehensive inventory management solution for tracking products, stock levels, and warehouse operations.',
      tech: 'Python, Database Management, Data Mining',
      link: 'https://github.com/Shivansh7a8/Inventory-Management-Project',
      demoLink: '#'
    },
    {
      title: 'Tess 2.0 - Python Virtual Assistant',
      description:
        'AI-powered virtual assistant with voice recognition, natural language processing, and task automation capabilities.',
      tech: 'Python, AI, NLP, Voice Recognition',
      link: 'https://github.com/Shivansh7a8/Tess-2.0-Python-based-Virtual-Assistant',
      demoLink: '#'
    }
  ];

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white'
          : 'bg-gradient-to-br from-gray-100 via-white to-gray-200 text-gray-900'
      } transition-all duration-500 relative overflow-hidden`}
    >
      {/* Particles Background */}
      <ParticlesBackground darkMode={darkMode} />
      
      {/* Content Container */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className={`fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-between items-center px-4 sm:px-6 py-3 sm:py-4 border-b backdrop-blur-md ${
            darkMode
              ? 'border-gray-700 bg-gradient-to-r from-gray-900/70 via-indigo-900/50 to-gray-900/70'
              : 'border-gray-200 bg-gradient-to-r from-white/70 via-indigo-50/60 to-white/70'
          }`}>
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">Shivansh Shukla</h1>
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              <Link href="/">
                <Button variant="ghost" className="text-sm lg:text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300">
                  <Home className="mr-1 lg:mr-2" size={16} />
                  Home
                </Button>
              </Link>
              <Link href="/certifications">
                <Button variant="ghost" className="text-sm lg:text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300">
                  Certifications
                </Button>
              </Link>
              <Link href="/internships">
                <Button variant="ghost" className="text-sm lg:text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300">
                  Internships
                </Button>
              </Link>
            </div>
            <a href="https://drive.google.com/file/d/1kJuBPUTsPfmJbJUY1iraydONhnQLD0Te/view" target="_blank" rel="noopener noreferrer" className="hidden sm:block">
              <Button variant="outline" className="text-xs sm:text-sm border-indigo-500 hover:bg-indigo-500 hover:text-white transition-all rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400 hover:from-green-300 hover:to-emerald-300">
                RESUME
              </Button>
            </a>
            <a href="#contact" className="hidden sm:block">
              <Button variant="outline" className="text-xs sm:text-sm border-purple-500 hover:bg-purple-500 hover:text-white transition-all rounded-full bg-purple-500/10 hover:bg-purple-500/20 ring-1 ring-purple-400/20 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-300 hover:to-pink-300">
                CONNECT ME
              </Button>
            </a>
            {/* Social icons */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-3 text-lg sm:text-xl">
              <a href="https://github.com/Shivansh7a8" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-indigo-400 p-1.5 sm:p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/shivansh-shukla-b7a1741b2/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-indigo-400 p-1.5 sm:p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                <FaLinkedin />
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shuklashivansh3998@gmail.com" target="_blank" rel="noreferrer" aria-label="Email" className="hover:text-indigo-400 p-1.5 sm:p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                <Mail />
              </a>
            </div>
            <Button variant="ghost" onClick={toggleTheme} className="rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 p-2">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" className="md:hidden rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 p-2">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className={darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-200'}>
                <div className="flex flex-col gap-4 mt-8">
                  <Link href="/" onClick={() => setSheetOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                      <Home className="mr-2" size={18} />
                      Home
                    </Button>
                  </Link>
                  <Link href="/certifications" onClick={() => setSheetOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                      Certifications
                    </Button>
                  </Link>
                  <Link href="/internships" onClick={() => setSheetOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                      Internships
                    </Button>
                  </Link>
                  <a href="https://drive.google.com/file/d/1kJuBPUTsPfmJbJUY1iraydONhnQLD0Te/view" target="_blank" rel="noopener noreferrer" className="w-full" onClick={() => setSheetOpen(false)}>
                    <Button variant="outline" className="w-full justify-start border-indigo-500 hover:bg-indigo-500 hover:text-white transition-all rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400">
                      View Resume
                    </Button>
                  </a>
                  <a href="#contact" className="w-full" onClick={() => setSheetOpen(false)}>
                    <Button variant="outline" className="w-full justify-start border-purple-500 hover:bg-purple-500 hover:text-white transition-all rounded-full bg-purple-500/10 hover:bg-purple-500/20 ring-1 ring-purple-400/20 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                      Connect Me
                    </Button>
                  </a>
                  <div className="flex items-center gap-4 mt-4 justify-center text-2xl">
                    <a href="https://github.com/Shivansh7a8" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-indigo-400 p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                      <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/shivansh-shukla-b7a1741b2/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-indigo-400 p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                      <FaLinkedin />
                    </a>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shuklashivansh3998@gmail.com" target="_blank" rel="noreferrer" aria-label="Email" className="hover:text-indigo-400 p-2 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20">
                      <Mail />
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>

        {/* Page Header */}
        <section className="text-center py-16 px-4 pt-28">
          <motion.h1
            className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Projects
          </motion.h1>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
            A showcase of my development work and technical projects
          </p>
        </section>



        {/* Projects Grid */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                className="bg-gradient-to-br from-cyan-900/40 via-blue-900/30 to-gray-900/50 rounded-2xl p-6 border border-indigo-500/30 shadow-md backdrop-blur-sm hover:border-cyan-400 transition-colors"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h4 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{project.title}</h4>
                <p className={`mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{project.description}</p>
                <p className={`text-sm mb-4 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>Tech: {project.tech}</p>
                <div className="flex items-center justify-between gap-3">
                  <a href={project.link} className="text-base font-semibold text-blue-600 hover:text-blue-500 backdrop-blur-md bg-transparent hover:bg-green-700/10 px-3 py-1.5 rounded-lg border border-green-700/50 transition-all">View Project →</a>
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                    <Button className="text-sm px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md">
                      Demo
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section (Larger) - moved to bottom */}
        <section id="contact" className="px-6 py-20 text-center">
          <div className={`max-w-4xl mx-auto backdrop-blur-xl border rounded-2xl p-8 sm:p-12 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${darkMode ? 'bg-gradient-to-br from-indigo-900/20 via-purple-900/15 to-gray-900/20 border-indigo-500/30 shadow-xl shadow-indigo-500/10 hover:border-indigo-400/50 hover:shadow-indigo-500/20' : 'bg-gradient-to-br from-white/40 via-indigo-50/30 to-white/40 border-indigo-200/50 shadow-xl shadow-indigo-200/30 hover:border-indigo-300/70 hover:shadow-indigo-300/40'}`}>
            <h3 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">Get in Touch</h3>
            <p className={`max-w-2xl mx-auto text-lg sm:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
              Interested in my projects or want to collaborate on a new idea? I&apos;d love to hear from you.
            </p>
            <div className="mt-8 flex justify-center gap-3 flex-wrap">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shuklashivansh3998@gmail.com" target="_blank" rel="noreferrer">
                <Button className="text-lg px-6 py-6 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                  <Mail size={20} /> Email Me
                </Button>
              </a>
              <Button
                onClick={async () => {
                  try { await globalThis.navigator?.clipboard?.writeText('shuklashivansh3998@gmail.com'); } catch {}
                  setCopied(true); setTimeout(() => setCopied(false), 1500);
                }}
                className="text-lg px-6 py-6 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 text-indigo-300 hover:text-indigo-200 flex items-center gap-2"
                type="button"
              >
                <Copy size={18} /> {copied ? 'Copied!' : 'Copy Email'}
              </Button>
            </div>
            <div className="flex justify-center gap-4 sm:gap-6 mt-6 text-2xl">
              <a href="https://github.com/Shivansh7a8" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 hover:text-indigo-400 transition-colors">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/shivansh-shukla-b7a1741b2/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 hover:text-indigo-400 transition-colors">
                <FaLinkedin />
              </a>
              <a href="https://wa.me/9415399896" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="p-3 rounded-full bg-green-500/10 hover:bg-green-500/20 ring-1 ring-green-400/20 hover:text-green-400 transition-colors">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={`text-center py-6 border-t ${darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-300 text-gray-600'} text-sm mt-12`}>
          © {new Date().getFullYear()} Shivansh Shukla — All Rights Reserved.
        </footer>
      </div>
    </div>
  );
}
