import { ArrowRight, Calendar, Star, Users, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import sophiePhoto from 'figma:asset/d8de72ddc55be9c9a5f86a98bf18c470d125fcdc.png';

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    {
      icon: Users,
      value: '2000+',
      label: 'Patients accompagnés',
      gradient: 'from-[#7DB8CC]/40 to-[#7DB8CC]/30',
      bgColor: 'bg-[#7DB8CC]/8',
    },
    {
      icon: Calendar,
      value: '10+',
      label: "Années d'expérience",
      gradient: 'from-[#F5A6BD]/40 to-[#F5A6BD]/30',
      bgColor: 'bg-[#F5A6BD]/8',
    },
    {
      icon: Star,
      value: '5.0',
      label: 'Note moyenne Google',
      gradient: 'from-[#E8C4A0]/50 to-[#D4B59E]/40',
      bgColor: 'bg-[#E8C4A0]/10',
    },
  ];

  return (
    <section 
      id="accueil" 
      className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'rgba(249, 247, 244, 0.7)' }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Texte à gauche */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase mb-6 font-semibold text-[#7DB8CC]">
                Cabinet d'ostéopathie à Rennes
              </p>
            </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 leading-tight">
              <span className="text-gradient">Sophie</span>
              <br />
              Guerin
            </h1>
          </motion.div>

          <motion.p 
            className="text-2xl mb-8 italic text-gray-500 flex items-center gap-3 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles className="w-7 h-7 text-[#F5A6BD]" />
            Votre bien-être au cœur de mes priorités
          </motion.p>

          <motion.p 
            className="text-lg text-gray-500 mb-10 leading-relaxed max-w-[500px] mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Une approche douce et personnalisée de l'ostéopathie, pour retrouver équilibre et harmonie au quotidien.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.a 
              href="#contact" 
              className="inline-flex items-center gap-2 gradient-bleu text-white px-7 py-3 rounded-full font-semibold shadow-lg"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(125, 184, 204, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                <Calendar className="w-5 h-5" />
              </motion.div>
              Prendre rendez-vous
            </motion.a>
            <motion.a 
              href="#soins" 
              className="px-7 py-3 rounded-full font-semibold border-2 border-[#7DB8CC] text-[#7DB8CC]"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(125, 184, 204, 0.1)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir mes soins
            </motion.a>
          </motion.div>
          </div>

          {/* Photo + Stats à droite */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Photo avec Modal */}
            <motion.div
              className="relative mb-6 cursor-pointer group"
              onClick={() => setIsModalOpen(true)}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={sophiePhoto}
                  alt="Sophie Guerin - Ostéopathe à Rennes"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover:opacity-100"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <p className="text-lg font-bold">Sophie Guerin</p>
                  <p className="text-sm opacity-90">Ostéopathe D.O.</p>
                </motion.div>
              </div>
            </motion.div>

            {/* 3 Statistiques en dessous */}
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className={`${stat.bgColor} rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100/50 text-center backdrop-blur-sm`}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  whileHover={{ 
                    y: -6,
                    boxShadow: "0 10px 25px rgba(125, 184, 204, 0.08)",
                  }}
                >
                  <motion.div
                    className={`w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-sm`}
                    whileHover={{ scale: 1.08, rotate: 3 }}
                  >
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </motion.div>
                  <motion.p 
                    className="text-xl md:text-2xl font-bold mb-1 text-gray-600"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-xs opacity-60 leading-tight text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal Photo en grand */}
      {isModalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative max-w-4xl w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors z-10"
            >
              <span className="text-2xl text-gray-600">×</span>
            </button>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={sophiePhoto}
                alt="Sophie Guerin - Ostéopathe à Rennes"
                className="w-full h-auto"
              />
            </div>
            <div className="text-center mt-6 text-white">
              <p className="text-2xl font-bold mb-2">Sophie Guerin</p>
              <p className="text-lg opacity-90">Ostéopathe D.O. - Rennes</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}