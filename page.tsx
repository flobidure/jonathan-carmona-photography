import Hero from '@/components/Hero'
import PortfolioGrid from '@/components/PortfolioGrid'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Section À Propos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif text-primary-800 mb-6">
              L'Expérience au Service de l'Émotion
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Après 15 ans à capturer les moments les plus précieux sur la Côte d'Azur, 
              je pose mes valises en Aveyron pour mettre mon expérience au service de 
              vos mariages. Mon approche ? Un reportage discret qui capture l'authenticité 
              et l'émotion naturelle de votre journée.
            </p>
            <p className="text-lg text-neutral-600">
              Spécialisé dans les mariages en châteaux, domaines et vignobles, je vous 
              accompagne avec bienveillance pour immortaliser chaque instant précieux 
              de manière intemporelle et élégante.
            </p>
          </div>
        </div>
      </section>

      {/* Section Portfolio */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-primary-800 mb-4">
              Portfolio
            </h2>
            <p className="text-lg text-neutral-600">
              Une sélection de mes plus beaux reportages de mariage
            </p>
          </div>
          <PortfolioGrid />
        </div>
      </section>

      {/* Section Services */}
      <Services />

      {/* Section Témoignages */}
      <Testimonials />

      {/* Section CTA */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Prêts à réserver votre date ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Les places sont limitées pour chaque saison. Contactez-moi dès maintenant 
            pour vérifier mes disponibilités et discuter de votre projet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary bg-white text-primary-700 hover:bg-neutral-100">
              Demander un devis
            </a>
            <a href="tel:0659448454" className="btn-secondary border-white text-white hover:bg-white/10">
              Appeler : 06 59 44 84 54
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
