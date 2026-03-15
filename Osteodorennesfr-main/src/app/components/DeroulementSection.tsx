import { ClipboardList, Stethoscope, Hand, FileCheck, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function DeroulementSection() {
  const steps = [
    {
      number: 1,
      icon: ClipboardList,
      title: 'Anamnèse - L\'écoute de votre histoire',
      description: 'Chaque séance commence par un entretien approfondi où je prends le temps d\'écouter attentivement votre motif de consultation, vos antécédents médicaux et vos attentes.',
      gradient: 'gradient-bleu',
      color: '#7DB8CC',
      points: [
        'Questions ciblées sur votre situation',
        'Prise en compte de votre historique',
        'Écoute active de vos attentes',
      ],
    },
    {
      number: 2,
      icon: Stethoscope,
      title: 'Examen et Analyse',
      description: 'J\'effectue une série de tests cliniques pour évaluer votre posture, votre mobilité et identifier les zones de restriction.',
      gradient: 'gradient-rose',
      color: '#F5A6BD',
      points: [
        'Observation posturale détaillée',
        'Tests de mobilité complète',
        'Palpation précise des restrictions',
      ],
    },
    {
      number: 3,
      icon: Hand,
      title: 'Traitement Ostéopathique',
      description: 'C\'est le cœur de la séance. J\'applique des techniques manuelles précises adaptées à votre situation pour libérer les tensions.',
      gradient: 'gradient-bleu',
      color: '#7DB8CC',
      points: [
        'Techniques adaptées à votre condition',
        'Approche douce et progressive',
        'Restauration de mobilité optimale',
      ],
    },
    {
      number: 4,
      icon: FileCheck,
      title: 'Conseils & Suivi',
      description: 'Pour prolonger les bienfaits de la séance, je vous transmets des conseils personnalisés et nous déterminons ensemble le suivi.',
      gradient: 'gradient-rose',
      color: '#F5A6BD',
      points: [
        'Conseils d\'hygiène de vie',
        'Plan de suivi personnalisé',
        'Prévention des récidives',
      ],
      isLast: true,
    },
  ];

  return (
    <section id="deroulement" className="py-20 relative overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4 font-semibold text-[#7DB8CC]">
            Déroulement
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Comment se déroule<br />
            <span className="text-gradient">une consultation ?</span>
          </h2>
          <p className="text-base sm:text-lg opacity-85 max-w-[700px] mx-auto px-4">
            Chaque séance suit un protocole rigoureux pour garantir des soins de qualité. Voici les différentes étapes de votre consultation.
          </p>
        </motion.div>

        <div className="max-w-[900px] mx-auto flex flex-col gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="grid md:grid-cols-[auto,1fr] gap-6 sm:gap-8 items-start"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              {/* Timeline & Icon */}
              <div className="flex md:flex-col items-start md:items-center gap-0">
                <motion.div 
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ${step.gradient} flex items-center justify-center shadow-xl relative`}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  >
                    <step.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </motion.div>
                  
                  {/* Step Number Badge */}
                  <motion.div 
                    className="absolute -top-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-lg flex items-center justify-center border-2"
                    style={{ borderColor: step.color }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                  >
                    <span className="font-bold text-xs sm:text-sm" style={{ color: step.color }}>
                      {step.number}
                    </span>
                  </motion.div>
                </motion.div>

                {/* Connector line (hidden on mobile, shown on desktop) */}
                {!step.isLast && (
                  <motion.div 
                    className="hidden md:block w-1 flex-grow bg-gradient-to-b from-[#7DB8CC] to-[#F5A6BD] opacity-20 my-4 min-h-[60px]"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                  />
                )}
              </div>

              {/* Content */}
              <motion.div 
                className="bg-gradient-to-br from-[#F9F7F4] to-white rounded-3xl p-6 sm:p-8 border border-[#E5E5E5] flex-1 shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(125, 184, 204, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 
                  className="font-display text-xl sm:text-2xl font-bold mb-3 sm:mb-4"
                  style={{ color: step.color }}
                >
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base opacity-80 mb-6 leading-relaxed">
                  {step.description}
                </p>

                <div className="flex flex-col gap-3">
                  {step.points.map((point, idx) => (
                    <motion.div 
                      key={idx}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.4 + idx * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <CheckCircle 
                        className="w-5 h-5 flex-shrink-0 mt-0.5" 
                        style={{ color: step.color }}
                      />
                      <span className="text-sm sm:text-base opacity-75 leading-relaxed">
                        {point}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}