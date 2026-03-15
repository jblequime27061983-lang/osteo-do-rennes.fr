import { Sparkles, Award, TrendingUp, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'Approche holistique',
      description: 'Je soigne la personne dans sa globalité, en tenant compte de tous les systèmes de votre corps',
      gradient: 'gradient-bleu',
    },
    {
      icon: Award,
      title: 'Expertise reconnue',
      description: 'Diplomée D.O. avec une solide formation hospitalière et une expérience de plus de 10 ans',
      gradient: 'gradient-rose',
    },
    {
      icon: TrendingUp,
      title: 'Évolution continue',
      description: 'Formation permanente pour vous proposer les meilleures techniques ostéopathiques actuelles',
      gradient: 'gradient-bleu',
    },
  ];

  const patients = [
    'Enfants et nourrissons',
    'Femmes enceintes',
    'Sportifs et actifs',
    'Seniors',
  ];

  return (
    <section id="apropos" className="py-20 relative overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.p 
              className="text-sm tracking-[0.3em] uppercase mb-4 font-semibold text-[#7DB8CC]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              À propos
            </motion.p>
            <motion.h2 
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Une ostéopathe à<br />
              <span className="text-gradient">votre écoute</span>
            </motion.h2>
            <motion.p 
              className="text-base sm:text-lg opacity-85 mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <strong>Sophie Guerin</strong>, ostéopathe diplomée (D.O.), vous accueille dans un cabinet chaleureux et bienveillant à Rennes.
            </motion.p>
            <motion.p 
              className="text-sm sm:text-base opacity-75 mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Mon approche combine la rigueur scientifique avec une écoute attentive. Je m'engage à proposer des soins adaptés à votre situation unique, en prenant le temps nécessaire pour comprendre votre corps et vos attentes.
            </motion.p>

            <div className="flex flex-col gap-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex gap-4 sm:gap-6 items-start"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.15 }}
                  whileHover={{ x: 10 }}
                >
                  <motion.div 
                    className={`w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-[1.25rem] ${feature.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5,
                    }}
                  >
                    <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <div className="pt-2 flex-1 min-w-0">
                    <p className="font-bold mb-1.5 text-base sm:text-lg text-[#7DB8CC]">
                      {feature.title}
                    </p>
                    <p className="text-sm sm:text-base opacity-75 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pt-12"
          >
            <motion.div 
              className="bg-gradient-to-br from-[#7DB8CC]/5 via-[#9B7EBD]/5 to-[#F5A6BD]/5 rounded-3xl p-6 sm:p-10 border border-[#7DB8CC]/20 shadow-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.p 
                className="text-sm tracking-wider uppercase mb-4 font-semibold text-[#7DB8CC] opacity-80"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.8 }}
                viewport={{ once: true }}
              >
                Pour qui ?
              </motion.p>
              <motion.h3 
                className="font-display text-2xl sm:text-3xl font-bold mb-8 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                J'accompagne <span className="text-gradient">tous types de patients</span>
              </motion.h3>

              <div className="grid gap-4 mb-10">
                {patients.map((patient, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ 
                      x: 10,
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                    }}
                  >
                    <motion.div
                      className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center shadow-md"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </motion.div>
                    <span className="font-semibold text-sm sm:text-base">{patient}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="p-6 bg-white rounded-2xl border-2 border-[#F5A6BD]/30"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(245, 166, 189, 0.5)",
                }}
              >
                <p className="text-xs sm:text-sm opacity-70 italic leading-relaxed text-center">
                  "Chaque patient est unique, et mérite une prise en charge personnalisée et attentive."
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}