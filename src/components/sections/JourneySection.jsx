import { motion } from 'framer-motion';

const JourneySection = ({ journeyData }) => {
  return (
    <section id="journey" className="relative py-20 pb-32">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl lg:text-6xl mb-20 font-serif tracking-tight pb-6 inline-block"
        style={{ color: '#3b3a34', borderBottom: '1px solid rgba(0,0,0,0.15)' }}
      >
        My Journey
      </motion.h2>

      <div className="space-y-10 border-l pl-8 ml-4 md:ml-12" style={{ borderColor: 'rgba(0,0,0,0.15)' }}>
        {journeyData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -30, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="relative"
          >
            <div className="absolute w-3 h-3 rounded-full -left-[37px] top-10 ring-4"
              style={{ backgroundColor: '#c97a56', boxShadow: '0 0 0 4px #e8dcc8' }} 
            />
            {/* Card: olive-sage background, light text */}
            <div className="premium-glass-card p-8 w-full md:max-w-3xl">
              <h3 className="text-2xl md:text-3xl font-serif text-offwhite mb-3 tracking-wide">{item.step}</h3>
              <p className="text-lg tracking-wide leading-relaxed font-light" style={{ color: 'rgba(245,242,232,0.8)' }}>
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default JourneySection;
