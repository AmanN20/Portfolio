import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';

const HeroSection = ({ heroData }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 w-full max-w-6xl relative flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 pt-20 md:pt-0"
      >
        <div className="flex-1 w-full text-center md:text-left max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif leading-[1.1] font-medium tracking-tight mb-8 break-words text-[clamp(2.5rem,6vw+1rem,5.5rem)]"
            style={{ color: '#3b3a34' }}
          >
            {heroData.greeting} <br />
            <span className="opacity-90">{heroData.role}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl font-light tracking-wide mb-12 max-w-xl mx-auto md:mx-0"
            style={{ color: '#6b6b60' }}
          >
            {heroData.subtitle}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center md:items-start gap-6 justify-center md:justify-start"
          >
            <Link to="/work" className="px-8 py-4 bg-accent text-offwhite rounded-full font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-[#b06746] shadow-lg shadow-accent/20">
              View Projects
            </Link>
            <Link 
              to="/journey" 
              className="px-8 py-4 bg-transparent rounded-full font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-black/5"
              style={{ border: '1px solid rgba(0,0,0,0.2)', color: '#3b3a34' }}
            >
              My Journey
            </Link>
          </motion.div>
        </div>

        {heroData.profileImage && (
          <div className="flex flex-col items-center shrink-0 mb-8 md:mb-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
              className="relative mb-6"
            >
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ ease: "easeInOut", duration: 6, repeat: Infinity }}
                className="w-56 h-56 sm:w-72 sm:h-72 lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden relative z-10"
                style={{ border: '1px solid rgba(0,0,0,0.12)', boxShadow: "0 20px 50px rgba(0,0,0,0.1)" }}
              >
                <img 
                  src={heroData.profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-700 hover:scale-105"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/800x800?text=Profile'; }}
                />
              </motion.div>
              
              {/* Elegant decorative circle */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full z-0 scale-[1.12]"
                style={{ border: '1px solid rgba(0,0,0,0.08)' }}
              />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex items-center gap-6 z-20"
            >
              {heroData.linkedin && (
                <a href={heroData.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#6b6b60] hover:text-[#c97a56] transition-colors duration-300">
                  <Linkedin size={24} />
                </a>
              )}
              {heroData.github && (
                <a href={heroData.github} target="_blank" rel="noopener noreferrer" className="text-[#6b6b60] hover:text-[#c97a56] transition-colors duration-300">
                  <Github size={24} />
                </a>
              )}
              {heroData.resume && (
                <a href={heroData.resume} target="_blank" rel="noopener noreferrer" className="text-[#6b6b60] hover:text-[#c97a56] transition-colors duration-300">
                  <FileText size={24} />
                </a>
              )}
              {heroData.email && (
                <a href={heroData.email.startsWith('mailto:') ? heroData.email : `mailto:${heroData.email}`} className="text-[#6b6b60] hover:text-[#c97a56] transition-colors duration-300">
                  <Mail size={24} />
                </a>
              )}
            </motion.div>
          </div>
        )}
      </motion.div>

    </section>
  );
};

export default HeroSection;
