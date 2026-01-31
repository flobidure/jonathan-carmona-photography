export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah & Thomas',
      location: 'Château de Fontanges',
      text: 'Jonathan a su capturer chaque émotion de notre journée avec une discrétion remarquable. Les photos sont magnifiques, naturelles et intemporelles. Exactement ce que nous voulions !',
      rating: 5,
    },
    {
      name: 'Emma & Lucas',
      location: 'Domaine de Baldassé',
      text: 'Un photographe à l\'écoute, professionnel et passionné. Les 15 ans d\'expérience se ressentent dans chaque cliché. Nous recommandons à 100% !',
      rating: 5,
    },
    {
      name: 'Julie & Maxime',
      location: 'Les Terrasses de Majorac',
      text: 'Jonathan a immortalisé notre mariage avec une sensibilité rare. Les photos racontent une véritable histoire. Un immense merci pour ce trésor de souvenirs.',
      rating: 5,
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-primary-800 mb-4">
            Témoignages
          </h2>
          <p className="text-lg text-neutral-600">
            Ce que disent les couples qui m'ont fait confiance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-neutral-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Étoiles */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Texte */}
              <p className="text-neutral-700 mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Auteur */}
              <div className="border-t border-neutral-200 pt-4">
                <p className="font-semibold text-primary-700">
                  {testimonial.name}
                </p>
                <p className="text-sm text-neutral-500">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA vers avis Google */}
        <div className="text-center mt-12">
          <p className="text-neutral-600 mb-4">
            Plus de témoignages sur Google Reviews
          </p>
          <a
            href="#"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
          >
            Voir tous les avis
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
