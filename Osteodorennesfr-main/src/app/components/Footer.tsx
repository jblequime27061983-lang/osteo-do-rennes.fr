import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { OsteoLogo } from './OsteoLogo';

export function Footer() {
  const [mentionsOpen, setMentionsOpen] = useState(false);
  const [cguOpen, setCguOpen] = useState(false);

  return (
    <>
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#E5E5E5] mt-8" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center shadow-[0_8px_20px_rgba(155,126,189,0.3)]">
                  <OsteoLogo className="w-6 h-6 text-white" variant="wellness" />
                </div>
                <div>
                  <span className="font-display text-lg font-bold block">Sophie Guerin</span>
                  <span className="text-xs opacity-60">Ostéopathe D.O.</span>
                </div>
              </div>
              <p className="text-sm opacity-75">
                Cabinet d'ostéopathie à Rennes. Une approche douce, globale et personnalisée pour votre bien-être.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="flex flex-col gap-3 text-sm opacity-75">
                <li>
                  <strong>Adresse :</strong> 29 Bld Léon Bourgeois, 35200 Rennes
                </li>
                <li>
                  <strong>Téléphone :</strong>{' '}
                  <a href="tel:0782843704" className="text-[#7DB8CC] font-semibold hover:underline">
                    07 82 84 37 04
                  </a>
                </li>
                <li>
                  <strong>Horaires :</strong> Lun-Ven 9h-20h, Sam 10h-14h
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Informations</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a href="#accueil" className="text-[#7DB8CC] text-sm hover:opacity-70 transition-opacity">
                    Accueil
                  </a>
                </li>
                <li>
                  <a href="#apropos" className="text-[#7DB8CC] text-sm hover:opacity-70 transition-opacity">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="#soins" className="text-[#7DB8CC] text-sm hover:opacity-70 transition-opacity">
                    Mes soins
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-[#7DB8CC] text-sm hover:opacity-70 transition-opacity">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-8 flex flex-wrap justify-between items-center gap-4">
            <p className="text-sm opacity-60">
              © 2026 Sophie Guerin - Ostéopathe. Tous droits réservés.
            </p>
            <div className="flex gap-8 text-sm">
              <button
                onClick={() => setMentionsOpen(true)}
                className="text-[#7DB8CC] hover:opacity-70 transition-opacity"
              >
                Mentions légales
              </button>
              <button
                onClick={() => setCguOpen(true)}
                className="text-[#7DB8CC] hover:opacity-70 transition-opacity"
              >
                Conditions d'utilisation
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mentions Légales Modal */}
      <Dialog open={mentionsOpen} onOpenChange={setMentionsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold">Mentions légales</DialogTitle>
          </DialogHeader>
          <div className="text-sm opacity-80 leading-relaxed space-y-6">
            <div>
              <h3 className="font-bold text-base mb-2">Editeur du site</h3>
              <p>
                <strong>Nom :</strong> Sophie Guerin<br />
                <strong>Titre :</strong> Ostéopathe D.O.<br />
                <strong>Adresse :</strong> 29 Boulevard Léon Bourgeois, 35200 Rennes<br />
                <strong>Téléphone :</strong> 07 82 84 37 04
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Responsable de publication</h3>
              <p>Sophie Guerin</p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Hébergeur du site</h3>
              <p>
                <strong>Nom :</strong> Canva<br />
                <strong>Site :</strong> www.canva.com
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Propriété intellectuelle</h3>
              <p>
                Le contenu de ce site, y compris les textes, images et logos, est protégé par les droits d'auteur. Toute reproduction sans autorisation explicite est interdite.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Données personnelles</h3>
              <p>
                Les informations collectées via le formulaire de contact sont traitées conformément à la RGPD. Elles ne seront utilisées que pour répondre à votre demande et ne seront pas communiquées à des tiers.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Limitation de responsabilité</h3>
              <p>
                Ce site est fourni à titre informatif. Sophie Guerin ne peut être tenue responsable des erreurs ou omissions, des dommages résultant de l'utilisation du site ou des services fournis.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Avertissement médical</h3>
              <p>
                Les informations présentes sur ce site ne remplacent pas une consultation médicale. En cas de doute, consultez votre médecin traitant.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* CGU Modal */}
      <Dialog open={cguOpen} onOpenChange={setCguOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold">Conditions d'utilisation</DialogTitle>
          </DialogHeader>
          <div className="text-sm opacity-80 leading-relaxed space-y-6">
            <div>
              <h3 className="font-bold text-base mb-2">Objet des CGU</h3>
              <p>
                Les présentes conditions régissent l'utilisation du site ostéopathe-sophieguerin.com et de tous les services associés.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Accès au site</h3>
              <p>
                L'accès au site est gratuit et réservé à un usage personnel. Vous acceptez de n'utiliser ce site que pour des fins légales.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Prise de rendez-vous</h3>
              <p>
                La prise de rendez-vous via ce site engage le patient à confirmer sa présence. Les annulations doivent être effectuées au moins 24 heures à l'avance.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Formulaire de contact</h3>
              <p>
                Les données saisies dans le formulaire de contact seront conservées uniquement pour répondre à votre demande. Vous pouvez demander la suppression de vos données à tout moment.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Modifications des CGU</h3>
              <p>
                Sophie Guerin se réserve le droit de modifier ces conditions à tout moment. Les modifications entrent en vigueur dès leur publication.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base mb-2">Droit applicable</h3>
              <p>
                Les présentes CGU sont soumises à la loi française et aux tribunaux compétents.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}