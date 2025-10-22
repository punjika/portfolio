'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Sun, Moon, Home, Mail, Copy, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ParticlesBackground from '@/components/ParticlesBackground';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '@/components/theme/ThemeProvider';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
}

export default function CertificationsPage() {
  const { darkMode, toggleTheme } = useTheme();
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const certifications = [
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle',
      date: 'Aug 2025',
      description: 'Credential ID: 102423176OCI25GAIOCP. Skills: Artificial Intelligence (AI), Large Language Models (LLM), Machine Learning',
      image: '/certificates/oracle.png'
    },
    {
      title: 'Test Automation in Java',
      issuer: 'EPAM Systems',
      date: 'Jun 2025',
      description: 'Credential ID: AAAAAY3A. Skills: JUnit, Selenium, Selenium WebDriver, Core Java, Object-Oriented Programming (OOP), Software Testing, Git, Version Control, UI Automation, Test Automation, UI Testing, Object Oriented Design, Selenium Testing, Version Control Tools',
      image: '/certificates/epam.png'
    },
    {
      title: 'PwC Switzerland - Power BI Job Simulation',
      issuer: 'Forage',
      date: 'Feb 2025',
      description: 'Credential ID: EazokvwDxSp4KrDPw. Skills: Data Visualization, Microsoft Power BI',
      image: '/certificates/pwc.png'
    },
    {
      title: 'Google Data Analytics',
      issuer: 'Coursera',
      date: 'Sep 2023',
      description: 'Skills: Data Visualization, Data Analytics',
      image: '/certificates/GDA.png'
    },
    {
      title: 'J.P. Morgan - Software Engineering Job Simulation',
      issuer: 'Forage',
      date: 'May 2023',
      description: 'Credential ID: NL8Yp8rBb2yoxrPLZ. Skills: Python (Programming Language), Linux',
      image: '/certificates/SE.png'
    },
    {
      title: 'Introduction to Git and GitHub',
      issuer: 'Coursera',
      date: 'Oct 2022',
      description: 'Foundational knowledge of version control with Git and GitHub',
      image: '/certificates/git.png'
    },
    {
      title: 'Foundations of User Experience (UX) Design',
      issuer: 'Coursera',
      date: 'Sep 2022',
      description: 'Foundational skills in UX design principles and user-centered design',
      image: '/certificates/ux.png'
    },
    {
      title: 'Programming Foundations with JavaScript, HTML and CSS',
      issuer: 'Coursera',
      date: 'May 2021',
      description: 'Foundational web development skills using JavaScript, HTML and CSS',
      image: '/certificates/hcj.png'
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
                  <Link href="/" onClick={() => setSheetOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-base hover:text-indigo-400 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 ring-1 ring-indigo-400/20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                      <Home className="mr-2" size={18} />
                      Home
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

        {/* Page Header */}
        <section className="text-center py-16 px-4 pt-28">
          <motion.h1
            className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Certifications
          </motion.h1>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
            A collection of 8+ professional certifications spanning AI, Data Analytics, Test Automation, and Web Development
          </p>
        </section>

        {/* Certifications Grid */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                className="bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-gray-900/50 rounded-2xl p-6 border border-indigo-500/30 shadow-md backdrop-blur-sm cursor-pointer"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedCert(cert)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h4 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{cert.title}</h4>
                <p className={`text-sm mb-2 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>{cert.issuer} | {cert.date}</p>
                <p className={`mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{cert.description}</p>
                <p className="text-base font-semibold text-blue-600 hover:text-blue-500 backdrop-blur-md bg-transparent hover:bg-green-700/10 px-3 py-1.5 rounded-lg border border-green-700/50 transition-all inline-block">Click to view certificate →</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certificate Modal */}
        <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
          <DialogContent className="max-w-4xl bg-gray-900 border-indigo-500/30">
            <DialogHeader>
              <DialogTitle className="text-2xl text-white">{selectedCert?.title}</DialogTitle>
              <DialogDescription className="text-indigo-300">
                {selectedCert?.issuer} | {selectedCert?.date}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              {selectedCert?.image ? (
                <Image 
                  src={selectedCert.image} 
                  alt={selectedCert.title}
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-lg border border-indigo-500/30"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-lg border border-indigo-500/30 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-300 text-lg mb-2">Certificate Preview Not Available</p>
                    <p className="text-gray-500 text-sm">Please add certificate image to /public/certificates/</p>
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
              Have questions about my certifications or want to collaborate? I&apos;d love to connect.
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
