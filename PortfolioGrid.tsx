'use client'

// Ce composant affichera les photos depuis Sanity CMS
// Pour l'instant, il affiche des placeholders

export default function PortfolioGrid() {
  // Placeholders - seront remplacés par les vraies photos de Sanity
  const placeholders = [
    { id: 1, title: 'Mariage Château', category: 'Château' },
    { id: 2, title: 'Mariage Vignoble', category: 'Vignoble' },
    { id: 3, title: 'Mariage Domaine', category: 'Domaine' },
    { id: 4, title: 'Émotion', category: 'Reportage' },
    { id: 5, title: 'Détails', category: 'Détails' },
    { id: 6, title: 'Couple', category: 'Portrait' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {placeholders.map((item) => (
        <div
          key={item.id}
          className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-gradient-to-br from-primary-200 to-accent-200 cursor-pointer"
        >
          {/* Placeholder - sera remplacé par Image de Next.js + Sanity */}
          <div className="absolute inset-0 flex items-center justify-center text-primary-700">
            <div className="text-center">
              <p className="text-lg font-serif">{item.title}</p>
              <p className="text-sm opacity-70">{item.category}</p>
            </div>
          </div>
          
          {/* Overlay au hover */}
          <div className="absolute inset-0 bg-primary-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white font-serif text-xl">Voir plus</span>
          </div>
        </div>
      ))}
    </div>
  )
}
