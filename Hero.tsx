import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Image de fond (placeholder) */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-accent-600">
        {/* Cette image sera remplacée par une vraie photo de Jonathan via Sanity */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 text-center text-white container-custom px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance">
          Vos Émotions,<br />Mes Images
        </h1>
        <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto text-balance opacity-95">
          15 ans d'expérience à capturer l'authenticité de vos plus beaux jours
        </p>
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Photographe de mariage en Aveyron • Reportages naturels & émotionnels
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/portfolio" 
            className="btn-primary bg-white text-primary-700 hover:bg-neutral-100"
          >
            Découvrir mon travail
          </Link>
          <Link 
            href="/contact" 
            className="btn-secondary border-white text-white hover:bg-white/10"
          >
            Demander un devis
          </Link>
        </div>

        {/* Badge d'expérience */}
        <div className="mt-12 inline-flex items-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
          <span className="text-3xl mr-3">✨</span>
          <span className="text-sm md:text-base">
            <strong>15 ans</strong> d'expérience • <strong>200+</strong> mariages immortalisés
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg 
          className="w-6 h-6 text-white" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  )
}
