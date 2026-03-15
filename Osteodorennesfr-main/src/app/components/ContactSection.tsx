import { useState } from 'react';
import { Phone, MapPin, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // ⚠️ IMPORTANT : Remplacez 'xeelojkd' par votre propre ID Formspree
      // 1. Créez un compte sur https://formspree.io
      // 2. Créez un nouveau formulaire
      // 3. Copiez votre ID unique (ex: abc123xyz)
      // 4. Remplacez dans l'URL ci-dessous
      const response = await fetch('https://formspree.io/f/xeelojkd', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Message envoyé !', {
          description: 'Je vous répondrai dans les plus brefs délais.',
        });
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        throw new Error('Erreur');
      }
    } catch (error) {
      toast.error('Erreur d\'envoi', {
        description: 'Veuillez réessayer ou appelez directement au 07 82 84 37 04.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 relative" style={{ backgroundColor: 'rgba(249, 247, 244, 0.7)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase mb-4 font-semibold text-[#7DB8CC]">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Prenez<br />
            <span className="text-gradient">rendez-vous</span>
          </h2>
        </div>

        {/* Contact Info */}
        <div className="max-w-[900px] mx-auto mb-16 grid md:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* Left: Call to Action */}
          <div className="bg-gradient-to-br from-[#7DB8CC]/10 to-[#F5A6BD]/10 rounded-[2rem] p-12 border border-[#7DB8CC]/20 text-center">
            <p className="text-sm tracking-wider uppercase mb-4 font-semibold text-[#7DB8CC] opacity-80">
              Le plus rapide
            </p>
            <p className="text-lg opacity-85 mb-8 leading-relaxed">
              Appelez-moi directement pour trouver le créneau qui vous convient.
            </p>
            <a 
              href="tel:0782843704"
              className="gradient-bleu text-white inline-flex items-center gap-3 text-lg px-10 py-5 rounded-full font-semibold shadow-[0_12px_32px_rgba(125,184,204,0.3)] hover:-translate-y-0.5 transition-all"
            >
              <Phone className="w-7 h-7" />
              07 82 84 37 04
            </a>
            <p className="text-sm opacity-60 mt-6">
              Lun-Ven : 9h-20h<br />
              Sam : 10h-14h
            </p>
          </div>

          {/* Right: Infos Pratiques */}
          <div className="flex flex-col gap-7">
            {/* Adresse */}
            <div className="p-6 rounded-3xl bg-white border border-[#E5E5E5]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl gradient-bleu flex items-center justify-center flex-shrink-0 shadow-[0_6px_16px_rgba(125,184,204,0.2)]">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="font-bold mb-2">Cabinet</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=29+Boulevard+Leon+Bourgeois+35200+Rennes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm opacity-75 hover:opacity-100 transition-opacity text-[#7DB8CC] break-words"
                  >
                    29 Bld Léon Bourgeois, 35200 Rennes
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-3xl bg-white border border-[#E5E5E5]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl gradient-rose flex items-center justify-center flex-shrink-0 shadow-[0_6px_16px_rgba(245,166,189,0.2)]">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="font-bold mb-2">Message</p>
                  <p className="text-sm opacity-75">
                    Utilisez le formulaire ci-dessous pour m'écrire
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-[700px] mx-auto p-10 rounded-3xl shadow-[0_20px_60px_rgba(125,184,204,0.1)] bg-white">
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl font-bold mb-4 text-[#7DB8CC]">
              Réservez votre consultation
            </h3>
            <p className="opacity-80 mb-6 text-lg">
              Appelez-moi ou envoyez un message ci-dessous.
            </p>
            <a 
              href="tel:0782843704"
              className="gradient-bleu text-white inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold hover:-translate-y-0.5 transition-all"
            >
              <Phone className="w-6 h-6" />
              Appeler maintenant
            </a>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E5E5] bg-[#F9F7F4] transition-all outline-none focus:border-[#7DB8CC]"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E5E5] bg-[#F9F7F4] transition-all outline-none focus:border-[#7DB8CC]"
                  placeholder="06 XX XX XX XX"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E5E5] bg-[#F9F7F4] transition-all outline-none focus:border-[#7DB8CC]"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Votre message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E5E5] bg-[#F9F7F4] transition-all outline-none focus:border-[#7DB8CC] resize-none"
                placeholder="Décrivez votre motif de consultation..."
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="gradient-rose text-white px-4 py-4 rounded-full text-lg font-semibold w-full disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(245, 166, 189, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.div>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Envoyer le message
                </>
              )}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}