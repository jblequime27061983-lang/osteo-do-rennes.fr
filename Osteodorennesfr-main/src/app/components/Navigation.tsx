import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OsteoLogo } from './OsteoLogo';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#apropos', label: 'À propos' },
    { href: '#soins', label: 'Mes soins' },
    { href: '#deroulement', label: 'Déroulement' },
    { href: '#temoignages', label: 'Témoignages' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-[#E5E5E5]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="max-w-[1280px] mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a 
          href="#accueil" 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="w-[50px] h-[50px] rounded-2xl flex items-center justify-center gradient-accent shadow-lg"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <OsteoLogo className="w-7 h-7 text-white" variant="wellness" />
          </motion.div>
          <div>
            <span className="font-display text-xl font-bold text-gradient leading-tight">
              Sophie Guerin
            </span>
            <p className="text-xs tracking-wider uppercase font-semibold text-[#7DB8CC]">
              Ostéopathe D.O.
            </p>
          </div>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#7A7A7A] hover:text-[#7DB8CC] transition-colors relative pb-3 block"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                const underline = e.currentTarget.querySelector('.underline-gradient') as HTMLElement;
                if (underline) underline.style.transform = 'scaleX(1)';
              }}
              onMouseLeave={(e) => {
                const underline = e.currentTarget.querySelector('.underline-gradient') as HTMLElement;
                if (underline) underline.style.transform = 'scaleX(0)';
              }}
            >
              {link.label}
              <span 
                className="underline-gradient absolute bottom-0 left-0 w-full h-[3px] rounded-full transition-transform duration-500 ease-out"
                style={{
                  background: 'linear-gradient(90deg, #7DB8CC 0%, #F5A6BD 50%, #7DB8CC 100%)',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  display: 'block'
                }}
              />
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-[#7A7A7A] hover:bg-[#7DB8CC]/10 transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="lg:hidden border-t border-[#E5E5E5] bg-white px-8 py-4 flex flex-col gap-2"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#7A7A7A] hover:text-[#7DB8CC] transition-colors"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}