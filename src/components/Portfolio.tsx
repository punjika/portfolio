 'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Mail, Sun, Moon, Copy, Menu } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ParticlesBackground from '@/components/ParticlesBackground';
import Image from 'next/image';
import { 
  SiJavascript, SiPython, SiHtml5, SiCss3, 
  SiAngular, SiSpring, SiGit, SiGithub, SiGitlab,
  SiPostgresql, SiSalesforce, SiThymeleaf, SiTypescript,
  SiPhp, SiReact, SiNodedotjs, SiExpress, SiFlask,
  SiNextdotjs, SiTailwindcss, SiTensorflow, SiScikitlearn,
  SiPandas, SiNumpy, SiMongodb, SiMysql, SiGooglecloud,
  SiOracle, SiDocker, SiLinux, SiSelenium, SiJunit5,
  SiIntellijidea, SiEclipseide, SiPycharm,
  SiPostman, SiJupyter, SiXampp, SiApachemaven, SiGradle,
  SiNpm, SiFigma, SiVercel
} from 'react-icons/si';
import { DiDatabase } from 'react-icons/di';
import { FaJava, FaGithub, FaLinkedin, FaWhatsapp, FaRProject } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';
import Link from 'next/link';
import { useTheme } from '@/components/theme/ThemeProvider';
import { education as educationData } from '../lib/profile';
import type { EducationEntry } from '../lib/profile';

// Rotating short titles shown under the profile image
const TITLES = [
  'Full Stack Developer',
  'Data Analyst',
  'Salesforce Administrator',
  'Java Developer',
  'Python Developer',
];

export default function Portfolio() {
  const { darkMode, toggleTheme } = useTheme();
  const [sheetOpen, setSheetOpen] = useState(false);

  const education = educationData;
  

  const skills = [
    // Programming Languages
    { name: 'Java', icon: FaJava, color: 'from-orange-600 to-red-600' },
    { name: 'Python', icon: SiPython, color: 'from-blue-400 to-yellow-500' },
    { name: 'JavaScript', icon: SiJavascript, color: 'from-yellow-400 to-yellow-600' },
    { name: 'TypeScript', icon: SiTypescript, color: 'from-blue-600 to-blue-800' },
    { name: 'PHP', icon: SiPhp, color: 'from-purple-600 to-indigo-600' },
    { name: 'R', icon: FaRProject, color: 'from-blue-500 to-blue-700' },
    
    // Frontend
    { name: 'HTML', icon: SiHtml5, color: 'from-orange-500 to-red-500' },
    { name: 'CSS', icon: SiCss3, color: 'from-blue-500 to-blue-700' },
    { name: 'React', icon: SiReact, color: 'from-cyan-400 to-blue-500' },
    { name: 'Angular', icon: SiAngular, color: 'from-red-600 to-red-800' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'from-gray-700 to-black' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'from-cyan-400 to-blue-600' },
    
    // Backend & Frameworks
    { name: 'Spring Boot', icon: SiSpring, color: 'from-green-500 to-green-700' },
    { name: 'Node.js', icon: SiNodedotjs, color: 'from-green-600 to-green-800' },
    { name: 'Express.js', icon: SiExpress, color: 'from-gray-600 to-gray-800' },
    { name: 'Flask', icon: SiFlask, color: 'from-gray-700 to-gray-900' },
    { name: 'Thymeleaf', icon: SiThymeleaf, color: 'from-green-600 to-green-800' },
    { name: 'Spring Security', icon: SiSpring, color: 'from-green-600 to-emerald-700' },
    
    // Data Science & ML
    { name: 'TensorFlow', icon: SiTensorflow, color: 'from-orange-500 to-orange-700' },
    { name: 'Scikit-learn', icon: SiScikitlearn, color: 'from-orange-400 to-blue-600' },
    { name: 'Pandas', icon: SiPandas, color: 'from-blue-600 to-purple-600' },
    { name: 'NumPy', icon: SiNumpy, color: 'from-blue-500 to-blue-700' },
    
    // Databases
    { name: 'SQL', icon: DiDatabase, color: 'from-blue-600 to-indigo-700' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'from-blue-500 to-blue-800' },
    { name: 'MongoDB', icon: SiMongodb, color: 'from-green-500 to-green-700' },
    { name: 'MySQL', icon: SiMysql, color: 'from-blue-600 to-orange-500' },
    { name: 'JPA', icon: DiDatabase, color: 'from-purple-500 to-purple-700' },
    
    // Cloud & DevOps
    { name: 'Google Cloud', icon: SiGooglecloud, color: 'from-blue-500 to-red-500' },
    { name: 'Oracle Cloud', icon: SiOracle, color: 'from-red-600 to-red-800' },
    { name: 'Docker', icon: SiDocker, color: 'from-blue-500 to-blue-700' },
    { name: 'Linux', icon: SiLinux, color: 'from-yellow-500 to-gray-800' },
    
    // Version Control & Tools
    { name: 'Git', icon: SiGit, color: 'from-orange-600 to-red-700' },
    { name: 'GitHub', icon: SiGithub, color: 'from-gray-700 to-gray-900' },
    { name: 'GitLab', icon: SiGitlab, color: 'from-orange-500 to-red-600' },
    
    // Testing & Quality
    { name: 'Selenium', icon: SiSelenium, color: 'from-green-500 to-green-700' },
    { name: 'JUnit', icon: SiJunit5, color: 'from-green-600 to-red-600' },
    
    // Other Tools
    { name: 'Salesforce', icon: SiSalesforce, color: 'from-cyan-400 to-blue-600' }
  ];

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white'
          : 'bg-gradient-to-br from-gray-100 via-white to-gray-200 text-gray-900'
      } transition-all duration-500 relative overflow-hidden`}
    >
      {/* Particles Background - Behind Everything */}
      <ParticlesBackground darkMode={darkMode} />
      
      {/* Content Container - Above Particles */}
      <div className="relative z-10">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-between items-center px-4 sm:px-6 py-3 sm:py-4 border-b backdrop-blur-md ${
          darkMode
            ? 'border-gray-700 bg-gradient-to-r from-gray-900/70 via-indigo-900/50 to-gray-900/70'
            : 'border-gray-200 bg-gradient-to-r from-white/70 via-indigo-50/60 to-white/70'
        }`}>
        <Link href="/">
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 cursor-pointer hover:scale-105 transition-transform">Shivansh Shukla</h1>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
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
            <Link href="/projects">
              <Button variant="ghost" className="text-sm lg:text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300">
                Projects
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
                <Link href="/projects" onClick={() => setSheetOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    Projects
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

      {/* Hero Section */}
      <section className="text-center py-20 px-4 pt-28">
        <motion.h2
          className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        >
          A Passionate Computer Science Graduate
        </motion.h2>
        <div className="max-w-2xl mx-auto space-y-3">
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-800'} transition-transform duration-200 hover:-translate-y-0.5 italic`}>
            &quot;The best code is no code at all.&quot; — Jeff Atwood
          </p>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-800'} transition-transform duration-200 hover:-translate-y-0.5 italic`}>
            &quot;Code is like humor. When you have to explain it, it&apos;s bad.&quot; — Cory House
          </p>
        </div>
        {/* Social icons removed from here and placed in the header */}
      </section>

      {/* Profile Image (before About Me) */}
      <section className="px-6 -mt-6 mb-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full ring-4 ring-indigo-500/40 shadow-xl overflow-hidden bg-gradient-to-br from-indigo-700/40 to-purple-700/40">
            <Image
              src="/Gemini_Generated_Image_tylx8vtylx8vtylx.png"
              alt="Profile photo of Shivansh Shukla"
              fill
              sizes="(max-width: 768px) 192px, 256px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Rotating Short Title under Profile Image (Typewriter) */}
      <section className="px-6 -mt-2 mb-10">
        <div className="max-w-4xl mx-auto flex items-center justify-center h-8 sm:h-10">
          <Typewriter
            words={TITLES}
            typingSpeed={85}
            deletingSpeed={55}
            delayBetweenWords={1200}
            loop
            cursor
            className="text-xl sm:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.35)]"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-12 max-w-4xl mx-auto">
        <div className={`rounded-2xl p-8 backdrop-blur-xl border ${
          darkMode 
            ? 'bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-gray-900/30 border-indigo-500/30 shadow-xl shadow-indigo-500/10' 
            : 'bg-gradient-to-br from-white/60 via-indigo-50/40 to-white/60 border-indigo-200/50 shadow-xl shadow-indigo-200/30'
        }`}>
          <h3 className="text-3xl font-bold mb-4 italic text-blue-900">About Me</h3>
          <p className="leading-relaxed mb-4 font-semibold text-lg text-indigo-400">
            I am passionate about building efficient, scalable systems and continuously learning emerging technologies. I strive to deliver clean, impactful solutions while contributing to organizational growth.
          </p>
          <p className={`leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
            A dynamic and enthusiastic individual who thrives in collaborative environments, embodying the qualities of a team player. Exceptional ability to multitask and adapt quickly is a testament to my versatility. Possess a strong penchant for learning, which is reflected in technical prowess across a wide spectrum of areas, including frontend technologies, computer fundamentals, Salesforce, programming languages such as Python and Java, as well as fundamental computer science concepts like <span className="font-semibold text-indigo-400">Data Structures and Algorithms (DSA)</span> and <span className="font-semibold text-indigo-400">Object-Oriented Programming (OOPs)</span>. Having proficiency in both spoken English and Hindi further underscores excellent communication skills and versatility in languages. Combination of technical expertise, a quick learning aptitude/attitude and strong teamwork make me an invaluable asset in professional context.
          </p>
          <ul className={`list-disc list-inside space-y-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Solved 1000+ DSA Questions
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Attended 25+ Expert lectures
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true }}
            >
              Engaged in National Level Hackathons
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              viewport={{ once: true }}
            >
              Practised 1k+ questions of Java and Python on Hackerrank
            </motion.li>
          </ul>
        </div>
      </section>

      {/* Education Section (Timeline) */}
      <section className="px-6 py-12 max-w-4xl mx-auto">
        <div className={`rounded-2xl p-8 backdrop-blur-xl border ${
          darkMode 
            ? 'bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-gray-900/30 border-indigo-500/30 shadow-xl shadow-indigo-500/10' 
            : 'bg-gradient-to-br from-white/60 via-indigo-50/40 to-white/60 border-indigo-200/50 shadow-xl shadow-indigo-200/30'
        }`}>
          <h3 className="text-3xl font-semibold mb-6 italic text-blue-900">Education</h3>
          <div className="relative pl-8">
          {/* vertical line */}
          <motion.div
            className={`absolute left-3 top-0 h-full w-[2px] origin-top ${darkMode ? 'bg-indigo-900/60' : 'bg-indigo-200'}`}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.2 }}
          />
          {education.map((edu: EducationEntry, idx: number) => (
            <motion.div
              key={`${edu.degree}-${edu.institution}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative mb-6"
            >
              {/* timeline dot */}
              <div className={`absolute -left-1.5 top-4 h-3.5 w-3.5 rounded-full ring-4 ${darkMode ? 'bg-indigo-400 ring-indigo-900/40' : 'bg-indigo-600 ring-indigo-200/70'}`} />
              <Card className="bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-gray-900/50 border border-indigo-500/30 hover:border-indigo-400 transition-colors backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-indigo-900/50 text-indigo-200' : 'bg-indigo-100 text-indigo-700'}`}>{edu.duration}</span>
                  </div>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>{edu.institution}</p>
                  <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{edu.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        </div>
      </section>


      {/* Skills Section */}
      <section className="px-6 py-12 max-w-5xl mx-auto">
        <h3 className="text-3xl font-semibold mb-6 italic text-blue-900">Skills</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className={`relative bg-gradient-to-br ${skill.color} shadow-lg shadow-indigo-500/20 rounded-xl text-center py-6 text-lg font-medium text-white hover:scale-105 transition-transform duration-300 border border-white/20 overflow-hidden`}
                whileHover={{ scale: 1.1, rotate: 1 }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Icon size={80} />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <Icon size={32} />
                  <span>{skill.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Tools Section */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h3 className="text-3xl font-semibold mb-6 italic text-blue-900">Tools</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {[
            { name: 'VS Code', icon: VscCode, color: 'from-blue-500 to-blue-700' },
            { name: 'IntelliJ IDEA', icon: SiIntellijidea, color: 'from-purple-600 to-pink-600' },
            { name: 'Eclipse', icon: SiEclipseide, color: 'from-purple-700 to-indigo-700' },
            { name: 'PyCharm', icon: SiPycharm, color: 'from-green-500 to-yellow-500' },
            { name: 'Postman', icon: SiPostman, color: 'from-orange-500 to-orange-700' },
            { name: 'Jupyter', icon: SiJupyter, color: 'from-orange-600 to-orange-800' },
            { name: 'XAMPP', icon: SiXampp, color: 'from-orange-500 to-red-600' },
            { name: 'Maven', icon: SiApachemaven, color: 'from-red-500 to-pink-600' },
            { name: 'Gradle', icon: SiGradle, color: 'from-green-600 to-teal-600' },
            { name: 'npm', icon: SiNpm, color: 'from-red-600 to-red-800' },
            { name: 'Figma', icon: SiFigma, color: 'from-purple-500 to-pink-500' },
            { name: 'Vercel', icon: SiVercel, color: 'from-gray-800 to-black' },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                className={`relative bg-gradient-to-br ${tool.color} shadow-lg shadow-indigo-500/20 rounded-xl text-center py-6 text-lg font-medium text-white hover:scale-105 transition-transform duration-300 border border-white/20 overflow-hidden`}
                whileHover={{ scale: 1.1, rotate: 1 }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Icon size={80} />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <Icon size={32} />
                  <span>{tool.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Internships, Certifications, and Projects are intentionally not shown on Home. Use header links to view them. */}

      {/* Contact Section (Larger) */}
      <section id="contact" className="px-6 py-20 text-center">
        <div className={`max-w-4xl mx-auto backdrop-blur-xl border rounded-2xl p-8 sm:p-12 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${darkMode ? 'bg-gradient-to-br from-indigo-900/20 via-purple-900/15 to-gray-900/20 border-indigo-500/30 shadow-xl shadow-indigo-500/10 hover:border-indigo-400/50 hover:shadow-indigo-500/20' : 'bg-gradient-to-br from-white/40 via-indigo-50/30 to-white/40 border-indigo-200/50 shadow-xl shadow-indigo-200/30 hover:border-indigo-300/70 hover:shadow-indigo-300/40'}`}>
          <h3 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">Get in Touch</h3>
          <p className={`max-w-2xl mx-auto text-lg sm:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
            I&apos;m open to full-time roles, internships, and collaboration opportunities. Let&apos;s build something impactful together.
          </p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shuklashivansh3998@gmail.com" target="_blank" rel="noreferrer">
              <Button className="text-lg px-6 py-6 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                <Mail size={20} /> Email Me
              </Button>
            </a>
            <CopyEmailButton />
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

  {/* Local component definition for copy action */}

      {/* Footer */}
      <footer className={`text-center py-6 border-t ${darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-300 text-gray-600'} text-sm`}>
        © {new Date().getFullYear()} Shivansh Shukla — All Rights Reserved.
      </footer>
      </div>
    </div>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const email = 'shuklashivansh3998@gmail.com';

  const handleCopy = async () => {
    try {
      await globalThis.navigator?.clipboard?.writeText(email);
    } catch {
      // Clipboard API not available; skip fallback to avoid deprecated APIs
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button
      onClick={handleCopy}
      className="text-lg px-6 py-6 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 text-indigo-300 hover:text-indigo-200 flex items-center gap-2"
      type="button"
    >
      <Copy size={18} /> {copied ? 'Copied!' : 'Copy Email'}
    </Button>
  );
}

interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetweenWords?: number;
  loop?: boolean;
  cursor?: boolean;
  className?: string;
}

function Typewriter({
  words,
  typingSpeed = 80,
  deletingSpeed = 50,
  delayBetweenWords = 1200,
  loop = true,
  cursor = true,
  className = ''
}: Readonly<TypewriterProps>) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex % words.length] || '';

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;

    // Deleting characters
    if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), deletingSpeed);
      return () => timeout && clearTimeout(timeout);
    }

    // Switch from deleting to typing next word
    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    // Typing characters
    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed);
      return () => timeout && clearTimeout(timeout);
    }

    // Finished typing current word
    if (!isDeleting && charIndex === currentWord.length) {
      if (loop || wordIndex < words.length - 1) {
        timeout = setTimeout(() => setIsDeleting(true), delayBetweenWords);
        return () => timeout && clearTimeout(timeout);
      }
    }
  }, [charIndex, isDeleting, currentWord.length, typingSpeed, deletingSpeed, delayBetweenWords, loop, wordIndex, words.length]);

  const text = currentWord.slice(0, charIndex);

  return (
    <span className={className}>
      {text}
      {cursor && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block align-middle w-[1px] h-[1em] bg-current animate-pulse"
        />
      )}
    </span>
  );
}
