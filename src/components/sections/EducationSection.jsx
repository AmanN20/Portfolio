import { motion } from 'framer-motion';

const EducationSection = ({ educationData, experienceData }) => {
  const headingStyle = { color: '#3b3a34', borderBottom: '1px solid rgba(0,0,0,0.15)' };

  const Card = ({ children }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="p-8 md:p-10 premium-glass-card group"
    >
      {children}
    </motion.div>
  );

  return (
    <section id="education" className="grid grid-cols-1 md:grid-cols-2 gap-20 py-16">
      
      {/* Education Column */}
      <div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl mb-16 font-serif tracking-tight pb-4 inline-block"
          style={headingStyle}
        >
          Education
        </motion.h2>

        <div className="space-y-10">
          {educationData.map((item) => (
            <Card key={item.id}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-serif text-offwhite">{item.title}</h3>
                <span className="text-accent text-sm font-medium tracking-wide bg-accent/20 px-3 py-1 rounded-full">{item.year}</span>
              </div>
              <p className="text-lg text-offwhite/90 mb-3 font-medium">{item.institution}</p>
              <p className="leading-relaxed font-light" style={{ color: 'rgba(245,242,232,0.75)' }}>{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Experience Column */}
      <div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl mb-16 font-serif tracking-tight pb-4 inline-block"
          style={headingStyle}
        >
          Experience
        </motion.h2>

        <div className="space-y-10">
          {experienceData.map((item) => (
            <Card key={item.id}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-serif text-offwhite">{item.role}</h3>
                <span className="text-accent text-sm font-medium tracking-wide bg-accent/20 px-3 py-1 rounded-full">{item.duration}</span>
              </div>
              <p className="text-lg text-offwhite/90 mb-3 font-medium">{item.company}</p>
              <p className="leading-relaxed font-light" style={{ color: 'rgba(245,242,232,0.75)' }}>{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default EducationSection;
