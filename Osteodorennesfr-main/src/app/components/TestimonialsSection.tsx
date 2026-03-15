import { Star, Mail, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import reviewsData from '../../data/reviews.json';

export function TestimonialsSection() {
  const reviews = reviewsData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section id="temoignages" className="py-20 relative overflow-hidden" style={{ backgroundColor: 'rgba(249, 247, 244, 0.7)' }}>
      {/* Decorative Quote */}
      <motion.div
        className="absolute top-10 left-10 opacity-5"
        animate={{ rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Quote className="w-64 h-64 text-[#7DB8CC]" />
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4 font-semibold text-[#7DB8CC]">
            Témoignages
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Ce que disent<br />
            <span className="text-gradient">mes patients</span>
          </h2>
          <p className="text-lg opacity-85 max-w-[600px] mx-auto">
            Découvrez les retours positifs de mes patients sur Google. Votre confiance est ma plus belle récompense.
          </p>
        </motion.div>

        <motion.div 
          className="max-w-[1000px] mx-auto mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div 
                key={index}
                className="p-6 rounded-3xl bg-white flex flex-col shadow-sm group relative min-h-[280px]"
                variants={cardVariants}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 20px 40px rgba(125, 184, 204, 0.15)",
                }}
              >
                {/* Quote decoration */}
                <Quote className="absolute -right-3 -top-3 w-20 h-20 text-[#F9F7F4] opacity-50 transform rotate-12 pointer-events-none" />

                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <motion.div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0"
                    style={{
                      background: review.gradient.includes('7DB8CC') 
                        ? 'linear-gradient(to bottom right, #7DB8CC, #5A9DB5)'
                        : review.gradient.includes('F5A6BD')
                        ? 'linear-gradient(to bottom right, #F5A6BD, #E895AA)'
                        : 'linear-gradient(to bottom right, #9B7EBD, #8A6DAC)'
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {review.initials}
                  </motion.div>
                </div>

                <div className="flex gap-1 mb-4 relative z-10">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star 
                        className={`w-4 h-4 ${i < review.stars ? 'fill-[#FFB800] text-[#FFB800]' : 'text-gray-300'}`}
                      />
                    </motion.div>
                  ))}
                </div>

                <p className="text-sm opacity-80 leading-relaxed flex-grow relative z-10 break-words">
                  {review.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col gap-4 items-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-lg font-semibold opacity-85">
            Vous avez apprécié votre consultation ?
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.a 
              href="https://www.google.com/search?q=Sophie+Guerin+Osteopathe+Rennes&hl=fr"
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bleu text-white px-7 py-3 rounded-full font-semibold shadow-lg inline-flex items-center gap-2"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(125, 184, 204, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Star className="w-5 h-5" />
              </motion.div>
              Laisser un avis
            </motion.a>
            <motion.a 
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold border-2 border-[#7DB8CC] text-[#7DB8CC]"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(125, 184, 204, 0.1)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              Me contacter
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}