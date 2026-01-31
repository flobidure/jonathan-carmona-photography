import Link from 'next/link'

export default function Services() {
  const services = [
    {
      title: 'Reportage Complet',
      price: '1 500€',
      duration: 'Journée complète (10h)',
      features: [
        'Préparatifs à la cérémonie',
        'Reportage émotion naturel',
        'Séance couple (30-45min)',
        'Soirée et ouverture de bal',
        '500+ photos retouchées',
        'Galerie en ligne privée',
        'Livraison sous 6 semaines',
      ],
      highlight: false,
    },
    {
      title: 'Formule Premium',
      price: '1 800€',
      duration: 'Journée complète + extras',
      features: [
        'Tout de la formule Complète',
        '✨ Séance engagement incluse',
        '✨ Prises de vues par drone',
        '✨ Album photo premium 30x30cm',
        '✨ Clé USB gravée',
        '600+ photos retouchées',
        'Livraison sous 6 semaines',
      ],
      highlight: true,
    },
    {
      title: 'Demi-Journée',
      price: '1 200€',
      duration: 'Cérémonie + cocktail (5h)',
      features: [
        'Cérémonie civile ou religieuse',
        'Vin d\'honneur / Cocktail',
        'Séance couple (20-30min)',
        '300+ photos retouchées',
        'Galerie en ligne privée',
        'Livraison sous 4 semaines',
      ],
      highlight: false,
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-primary-800 mb-4">
            Prestations & Tarifs
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Des formules transparentes adaptées à vos besoins. Tous mes reportages 
            incluent la retouche professionnelle et la livraison en haute résolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className={`rounded-2xl p-8 ${
                service.highlight
                  ? 'bg-primary-500 text-white ring-4 ring-accent-400 transform scale-105'
                  : 'bg-neutral-50 text-neutral-900'
              }`}
            >
              {service.highlight && (
                <div className="inline-block bg-accent-400 text-primary-900 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  ⭐ Recommandé
                </div>
              )}
              
              <h3 className="text-2xl font-serif font-bold mb-2">
                {service.title}
              </h3>
              <p className={`text-sm mb-4 ${service.highlight ? 'text-white/80' : 'text-neutral-600'}`}>
                {service.duration}
              </p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold">{service.price}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className={`w-5 h-5 mr-2 mt-0.5 flex-shrink-0 ${
                        service.highlight ? 'text-accent-300' : 'text-primary-500'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                  service.highlight
                    ? 'bg-white text-primary-700 hover:bg-neutral-100'
                    : 'bg-primary-500 text-white hover:bg-primary-600'
                }`}
              >
                Réserver
              </Link>
            </div>
          ))}
        </div>

        {/* Options supplémentaires */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-serif text-primary-800 mb-6">
            Options supplémentaires
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 bg-neutral-50 rounded-lg">
              <p className="font-semibold text-primary-700 mb-2">Séance Engagement</p>
              <p className="text-2xl font-bold text-primary-600 mb-2">250€</p>
              <p className="text-sm text-neutral-600">1h • 50+ photos</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-lg">
              <p className="font-semibold text-primary-700 mb-2">Album Premium</p>
              <p className="text-2xl font-bold text-primary-600 mb-2">350€</p>
              <p className="text-sm text-neutral-600">30x30cm • 40 pages</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-lg">
              <p className="font-semibold text-primary-700 mb-2">Drone Aérien</p>
              <p className="text-2xl font-bold text-primary-600 mb-2">200€</p>
              <p className="text-sm text-neutral-600">Vues aériennes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
