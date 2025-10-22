'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Sun, Moon, Home, Mail, Copy, Menu } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ParticlesBackground from '@/components/ParticlesBackground';
import Link from 'next/link';
import { useTheme } from '@/components/theme/ThemeProvider';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import Image from 'next/image';

interface Internship {
  company: string;
  duration: string;
  role: string;
  description: string;
  certImage?: string;
}

export default function InternshipsPage() {
  const { darkMode, toggleTheme } = useTheme();
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const internships: Internship[] = [
    {
      company: 'SmartInternz',
      duration: 'Jul 2025 - Sep 2025 · 3 mos',
      role: 'ServiceNow Administrator',
      description:
        'Remote internship focusing on ServiceNow Administration and IT Service Management. Gained hands-on experience with ServiceNow platform, testing, and administration.',
      certImage: '/internships/servicenow.png'
    },
    {
      company: 'Chegg India',
      duration: 'Apr 2024 - Aug 2025 · 1 yr 5 mos',
      role: 'Managed Network Expert (Subject Expert)',
      description:
        'Freelance subject expert providing solutions and guidance in networking and computer science topics. Worked remotely to help students understand complex technical concepts.',
      certImage: '/internships/Chegg.jpg'
    },
    {
      company: 'Edunet Foundation',
      duration: 'Feb 2025 - Mar 2025 · 2 mos',
      role: 'AI Intern',
      description:
        'Built an AI powered Resume Screening and Candidate Ranking application, implementing concepts of machine learning, NLP and Python.',
      certImage: '/internships/edunet.jpeg'
    },
    {
      company: 'AI Variant',
      duration: 'Sep 2024 - Dec 2024 · 4 mos',
      role: 'Full-stack Java Developer',
      description:
        'Developed Employee Management System (EMS) using Spring Boot framework for backend and Thymeleaf for frontend, integrated with Bootstrap. Implemented multi-tab form for employee details and Role-Based Login for different users.',
      certImage: '/internships/excelr.png'
    },
    {
      company: 'SmartInternz',
      duration: 'Sep 2024 - Oct 2024 · 2 mos',
      role: 'Cloud Intern',
      description:
        'Google Cloud Gen AI program focused on learning about the evolution of generative AI and key models like VAEs, GANs, and LLMs.',
      certImage: '/internships/cloud.jpg'
    },
    {
      company: 'SmartInternz',
      duration: 'Apr 2023 - May 2023 · 2 mos',
      role: 'Salesforce Administrator',
      description:
        'Remote internship working with Apex Programming, Lightning Web Components, Customer Relationship Management (CRM), and Database Administration.',
      certImage: '/internships/Sadmin.png'
    },
    {
      company: 'TXON',
      duration: 'Mar 2023 · 1 mo',
      role: 'Web Developer and Designer',
      description:
        'Remote internship focused on web development using HTML5, JavaScript, CSS, and Bootstrap Framework for front-end development.',
      certImage: '/internships/WebD.png'
    },
    {
      company: 'Oasis Infobyte',
      duration: 'Feb 2023 · 1 mo',
      role: 'DataScience Intern',
      description:
        'Remote internship working with data science tools and libraries including NumPy, Matplotlib, TensorFlow, Seaborn, and pandas.',
      certImage: '/internships/DS.png'
    },
    {
      company: 'Rubbrix',
      duration: 'Apr 2022 - Jun 2022 · 3 mos',
      role: 'Salesforce Developer',
      description:
        'Worked with Apex Programming, Lightning Web Components, SQL, and Salesforce.com Development to create customized CRM solutions.',
      certImage: '/internships/sdev.png'
    },
    {
      company: 'ELITE TECHNO GROUPS',
      duration: 'Aug 2021 - Sep 2021 · 2 mos',
      role: 'Python Developer',
      description:
        'Remote internship in India focusing on Machine Learning and Data Science. Completed project on Inventory management system data analysis using Python, Big Data, and Data Mining techniques.',
      certImage: '/internships/etg.jpg'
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

        {/* Page Header */}
        <section className="text-center py-16 px-4 pt-28">
          <motion.h1
            className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Internships
          </motion.h1>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
            A comprehensive journey through 10+ internships spanning Full-Stack Development, Salesforce, AI/ML, Data Science, and Cloud Technologies
          </p>
        </section>

        {/* Internships Timeline */}
        <section className="px-6 py-12 max-w-5xl mx-auto">
          <div className="relative pl-8">
            <motion.div
              className={`absolute left-3 top-0 h-full w-[2px] origin-top ${darkMode ? 'bg-indigo-900/60' : 'bg-indigo-200'}`}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.2 }}
            />
            {internships.map((intern, idx) => (
              <motion.div
                key={`${intern.company}-${intern.duration}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => setSelectedInternship(intern)}
                className="relative mb-6 cursor-pointer"
              >
                <div className={`absolute -left-1.5 top-5 h-3.5 w-3.5 rounded-full ring-4 ${darkMode ? 'bg-indigo-400 ring-indigo-900/40' : 'bg-indigo-600 ring-indigo-200/70'}`} />
                <Card className="bg-gradient-to-br from-blue-900/40 via-indigo-900/30 to-gray-900/50 border border-indigo-500/30 hover:border-indigo-400 transition-colors backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{intern.company}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-indigo-900/50 text-indigo-200' : 'bg-indigo-100 text-indigo-700'}`}>{intern.duration}</span>
                    </div>
                    <p className={`text-md mt-1 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>{intern.role}</p>
                    <p className={`text-lg mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{intern.description}</p>
                    <p className="text-base font-semibold mt-2 text-blue-600 hover:text-blue-500 backdrop-blur-md bg-transparent hover:bg-green-700/10 px-3 py-1.5 rounded-lg border border-green-700/50 transition-all inline-block">Click to view certificate →</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certificate Modal */}
        <Dialog open={!!selectedInternship} onOpenChange={() => setSelectedInternship(null)}>
          <DialogContent className="max-w-4xl bg-gray-900 border-indigo-500/30">
            <DialogHeader>
              <DialogTitle className="text-2xl text-white">{selectedInternship?.company} — Internship Certificate</DialogTitle>
              <DialogDescription className="text-indigo-300">
                {selectedInternship?.duration} | {selectedInternship?.role}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              {selectedInternship?.certImage ? (
                <Image
                  src={selectedInternship.certImage}
                  alt={`${selectedInternship.company} internship certificate`}
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-lg border border-indigo-500/30"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-lg border border-indigo-500/30 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-300 text-lg mb-2">Certificate Preview Not Available</p>
                    <p className="text-gray-500 text-sm">Please add certificate image to /public/internships/</p>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Contact Section (Larger) */}
        <section id="contact" className="px-6 py-20 text-center">
          <div className={`max-w-4xl mx-auto backdrop-blur-xl border rounded-2xl p-8 sm:p-12 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${darkMode ? 'bg-gradient-to-br from-indigo-900/20 via-purple-900/15 to-gray-900/20 border-indigo-500/30 shadow-xl shadow-indigo-500/10 hover:border-indigo-400/50 hover:shadow-indigo-500/20' : 'bg-gradient-to-br from-white/40 via-indigo-50/30 to-white/40 border-indigo-200/50 shadow-xl shadow-indigo-200/30 hover:border-indigo-300/70 hover:shadow-indigo-300/40'}`}>
            <h3 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">Get in Touch</h3>
            <p className={`max-w-2xl mx-auto text-lg sm:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
              Want to know more about my internship work or discuss an opportunity? Let&apos;s connect.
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
