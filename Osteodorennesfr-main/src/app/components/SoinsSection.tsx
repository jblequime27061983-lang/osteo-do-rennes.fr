import { Activity, Brain, Heart, Baby, Smile, Dumbbell, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function SoinsSection() {
  const soins = [
    {
      icon: Activity,
      title: 'Ostéopathie Structurelle',
      description: 'Spécialisée dans le traitement de l\'appareil locomoteur, cette approche corrige les restrictions de mobilité des vertèbres, articulations et muscles. Je rétablis l\'équilibre postural et la mobilité articulaire pour soulager les douleurs.',
      bgColor: '#7DB8CC',
      lightBg: '#E8F4F7',
      pathologies: ['Lombalgies', 'Cervicalgies', 'Sciatique', 'Entorses', 'Tendinites', 'Arthrose'],
    },
    {
      icon: Brain,
      title: 'Ostéopathie Crânienne',
      description: 'Cette approche délicate traite le système crânio-sacré par des techniques très douces. Elle rétablit l\'équilibre des membranes et du liquide céphalorachidien, harmonisant ainsi les fonctions du système nerveux et facilitant l\'auto-guérison du corps.',
      bgColor: '#F5A6BD',
      lightBg: '#FDF0F3',
      pathologies: ['Migraines', 'Céphalées', 'Troubles du sommeil', 'Stress', 'Acouphènes', 'Sinusites'],
    },
    {
      icon: Heart,
      title: 'Ostéopathie Viscérale',
      description: 'Basée sur l\'étude minutieuse des mobilités organiques, cette technique restaure la mobilité et la vitalité des organes. Elle agit sur les restrictions viscérales qui impactent votre digestion, circulation et bien-être général.',
      bgColor: '#7DB8CC',
      lightBg: '#E8F4F7',
      pathologies: ['Digestion', 'Transit', 'Reflux', 'Constipation', 'Ballonnements', 'Nausées'],
    },
    {
      icon: Baby,
      title: 'Ostéopathie Périnatalité',
      description: 'Je vous accompagne pendant la grossesse et après l\'accouchement. Cette approche spécialisée soulage les maux de grossesse, prépare le corps à l\'accouchement et facilite la récupération post-partum en rééquilibrant le bassin et la colonne vertébrale.',
      bgColor: '#F5A6BD',
      lightBg: '#FDF0F3',
      pathologies: ['Douleurs lombaires', 'Mal de dos', 'Nausées', 'Préparation accouchement', 'Récupération post-partum'],
    },
    {
      icon: Smile,
      title: 'Ostéopathie Pédiatrie',
      description: 'Adaptée aux enfants et nourrissons, cette approche très douce traite les dysfonctionnements pouvant apparaître après l\'accouchement ou lors du développement. Je crée un environnement ludique et rassurant pour le bien-être de votre enfant.',
      bgColor: '#7DB8CC',
      lightBg: '#E8F4F7',
      pathologies: ['Coliques', 'RGO', 'Troubles du sommeil', 'Plagiocéphalie', 'Troubles ORL'],
    },
    {
      icon: Dumbbell,
      title: 'Ostéopathie Sportive',
      description: 'Je vous accompagne avant et après vos activités physiques. Cette approche améliore la performance, prévient les blessures et accélère la récupération en optimisant votre mobilité et en éliminant les déséquilibres musculaires.',
      bgColor: '#F5A6BD',
      lightBg: '#FDF0F3',
      pathologies: ['Tendinites', 'Entorses', 'Douleurs musculaires', 'Préparation sportive', 'Récupération'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="soins" className="py-20 overflow-hidden" style={{ backgroundColor: 'rgba(249, 247, 244, 0.7)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4 font-semibold text-[#7DB8CC]">
            Mes soins
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Des techniques<br />
            <span className="text-gradient">adaptées à vos besoins</span>
          </h2>
          <p className="text-lg opacity-85 max-w-[600px] mx-auto">
            Je combine plusieurs approches ostéopathiques pour vous offrir un soin personnalisé et efficace.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {soins.map((soin, index) => (
            <motion.article 
              key={index}
              className="bg-white rounded-3xl p-6 flex flex-col shadow-sm group cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(125, 184, 204, 0.15)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Icon - COULEUR PLATE avec animation */}
              <motion.div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden"
                style={{ backgroundColor: soin.bgColor }}
                whileHover={{ 
                  rotate: [0, -10, 10, -10, 0],
                  scale: 1.1,
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <soin.icon className="w-7 h-7 text-white" />
                </motion.div>
              </motion.div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold mb-3 group-hover:text-[#7DB8CC] transition-colors">
                {soin.title}
              </h3>

              {/* Description */}
              <p className="opacity-85 text-sm mb-5 flex-grow leading-relaxed">
                {soin.description}
              </p>

              {/* Pathologies - COULEUR PLATE UNIQUEMENT */}
              <motion.div 
                className="p-4 rounded-2xl"
                style={{ backgroundColor: soin.lightBg }}
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
              >
                <p 
                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                  style={{ color: soin.bgColor }}
                >
                  Pathologies traitées
                </p>
                <div className="flex flex-wrap gap-2">
                  {soin.pathologies.map((pathologie, idx) => (
                    <motion.span 
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white"
                      style={{ color: soin.bgColor }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, type: "spring" }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: soin.bgColor,
                        color: '#FFFFFF',
                        transition: { duration: 0.2 }
                      }}
                    >
                      <CheckCircle className="w-3 h-3" />
                      {pathologie}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}