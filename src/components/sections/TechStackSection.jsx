import { motion } from 'framer-motion';

const TechStackSection = ({ techStackData }) => {
  const categories = [
    { title: 'Frontend', items: techStackData.frontend },
    { title: 'Backend', items: techStackData.backend },
    { title: 'Database', items: techStackData.database }
  ];

  return (
    <section id="tech" className="relative py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl lg:text-6xl mb-20 font-serif tracking-tight pb-6 inline-block"
        style={{ color: '#3b3a34', borderBottom: '1px solid rgba(0,0,0,0.15)' }}
      >
        Core Technologies
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {categories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
            className="p-10 md:p-12 premium-glass-card group/card"
          >
            {/* Card title — light on the olive-sage card */}
            <h3 className="text-3xl font-serif text-offwhite mb-8 tracking-wide">
              {category.title}
            </h3>
            
            <ul className="space-y-6">
              {category.items.map((item) => (
                <li 
                  key={item}
                  className="text-xl font-light flex items-center justify-between group"
                  style={{ color: 'rgba(245,242,232,0.85)' }}
                >
                  <span className="group-hover:text-offwhite transition-colors duration-300">
                    {item}
                  </span>
                  <div className="h-px w-8 bg-white/20 group-hover:bg-accent group-hover:w-12 transition-all duration-500" />
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechStackSection;
