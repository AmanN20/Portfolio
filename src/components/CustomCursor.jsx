import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-beige pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        animate={{ x: position.x - 16, y: position.y - 16 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-beige rounded-full pointer-events-none z-[10000] hidden md:block mix-blend-difference opacity-70"
        style={{ left: position.x - 4, top: position.y - 4 }}
      />
    </>
  );
};

export default CustomCursor;
