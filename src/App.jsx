import { useEffect, useState } from "react";

const sampleCards=[
  {
    id: 1,
    title: "Ocean Focus",
    description: "Calm, blue gradients and gentle waves. Great for focus sessions or background visuals.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    tag: "Productivity",
    price: 10,
  },
  {
    id: 2,
    title: "Minimal Desk",
    description: "Clean, light card layout that you can reuse with different content.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200",
    tag: "Workspace",
    price: 25,
  },
  {
    id: 3,
    title: "City Morning",
    description: "Soft light, simple typography, and subtle borders.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
    tag: "Inspiration",
    price: 15,
  },
  {
    id: 4,
    title: "Study Mode",
    description: "Use children to pass any JSX into this card body.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
    tag: "Learning",
    price: 20,
  },
  {
    id: 5,
    title: "Reusable Layout",
    description: "The same card component wraps different content.",
    image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200",
    tag: "Patterns",
    price: 30,
  },
  {
    id: 6,
    title: "Light Theme",
    description: "Soft gray background, white cards, pastel accents.",
    image: "https://images.unsplash.com/photo-1551516594-56cb78394645?q=80&w=1200",
    tag: "Design",
    price: 35,
  },
]

function Header(){
  return(
    <header className="text-center p-16">
      <h1 className="text-3xl text-black font-bold">Tailwind CSS Grid Cards</h1>
      <p className="text-gray-500 mt-7">Light, simple layout built with Tailwind CSS — using grid, borders, rounded corners, and soft colors.</p>
    </header>
  )
}
function Card({card}) {
  return(
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="relative">
        <img
          src={card.image}
          alt={card.title}
          className="h-48 w-full rounded-tl-xl rounded-tr-xl"
        />
        <span className="absolute top-3 left-3 bg-white text-xs font-medium text-black px-3 py-1 rounded-xl">
          {card.tag}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-black">
          {card.title}
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          {card.description}
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const [filterCard, setFilterCard]=useState(sampleCards)
  const [category, setCategory]=useState("All")

  useEffect(()=>{
    if(category==="All"){
      setFilterCard(sampleCards)
    } else {
      setFilterCard(sampleCards.filter(c=>c.tag===category))
    }
  }, [category])

  const categories=["All", "Productivity", "Workspace", "Inspiration", "Learning", "Patterns", "Design"]
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8 flex-wrap gap">
          <div className="flex gap-2 flex-wrap">
            {categories.map(card=>(
              <button
                key={card}
                onClick={()=>setCategory(card)}
                className={`px-4 py-2 text-sm rounded-xl border ${category===card ? "bg-blue-500 text-white border-blue-500" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"}`}>
                {card}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-400">Showing {filterCard.length} cards</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-0">
          {filterCard.map(card=>(
            <div key={card.id} className="w-full">
              <Card card={card}/>
            </div>
          ))}
        </div>
      </main>
    </>
  )
} 