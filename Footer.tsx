import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Colonne 1 : À propos */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif text-white mb-4">
              Jonathan Carmona
            </h3>
            <p className="text-neutral-400 mb-4">
              Photographe de mariage en Aveyron. 15 ans d'expérience à capturer 
              l'authenticité et l'émotion de vos plus beaux jours.
            </p>
            <div className="flex flex-col space-y-2">
              <a href="tel:0659448454" className="hover:text-accent-500 transition-colors">
                📱 06 59 44 84 54
              </a>
              <a href="mailto:jonathan.carmona@gmail.com" className="hover:text-accent-500 transition-colors">
                ✉️ jonathan.carmona@gmail.com
              </a>
              <p className="text-neutral-400">
                📍 Aveyron (Rodez, Millau, Villefranche-de-Rouergue)
              </p>
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-accent-500 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-accent-500 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent-500 transition-colors">
                  Services & Tarifs
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-accent-500 transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Zones */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Zones d'intervention</h4>
            <ul className="space-y-2 text-neutral-400">
              <li>Rodez</li>
              <li>Millau</li>
              <li>Villefranche-de-Rouergue</li>
              <li>Conques</li>
              <li>Belcastel</li>
              <li>Tout l'Aveyron</li>
            </ul>
          </div>
        </div>

        {/* Barre de copyright */}
        <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-500 text-sm">
            © {currentYear} Jonathan Carmona Photographie. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/mentions-legales" className="text-neutral-500 hover:text-accent-500 text-sm transition-colors">
              Mentions légales
            </Link>
            <Link href="/cgv" className="text-neutral-500 hover:text-accent-500 text-sm transition-colors">
              CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
