import plannerImage from 'figma:asset/bfd3b1333c315c1fbfcf4414dcb57c7ef1dd9372.png';
import ninetyDaysImage from 'figma:asset/c2ff3b18171642287ff2c0d6bbb02a4da993727e.png';
import bundleImage from 'figma:asset/42861cca78d00ec273612b7ac729f6ee2b7e97cb.png';
import { ProductCard } from './components/ProductCard';

export default function App() {
  const products = [
    {
      title: "2026 YEAR PLANNER",
      description: "A full-year command system that turns vision into structure, priorities into plans, and time into controlled execution across twelve months.",
      image: plannerImage,
      url: "https://focusedfolio.gumroad.com/l/2026planner"
    },
    {
      title: "THERE ARE ONLY 90 DAYS",
      description: "A short-cycle execution system that forces focus, daily discipline, measurable action, and visible results in ninety days.",
      image: ninetyDaysImage,
      url: "https://focusedfolio.gumroad.com/l/90days"
    },
    {
      title: "COMPLETE BUNDLE",
      description: "An integrated system where you design the year strategically and execute it relentlessly in repeatable ninety-day cycles with proof of progress.",
      image: bundleImage,
      url: "https://focusedfolio.gumroad.com/l/bundle"
    }
  ];

  return (
    <div className="min-h-screen bg-[#c4c4c4] flex items-center justify-center p-4">
      <div className="w-full max-w-md flex flex-col items-center justify-center space-y-6 py-8">
        {/* Header */}
        <div className="text-center px-4">
          <h1 className="text-[2.5rem] leading-tight tracking-tight mb-2" style={{ fontWeight: 900 }}>
            FOCUSED FOLIO
          </h1>
          <p className="text-[0.95rem] tracking-wide" style={{ fontWeight: 700 }}>
            Turning Pages Transforming Lives
          </p>
        </div>

        {/* Product Cards */}
        <div className="w-full space-y-4 px-4">
          {products.map((product, index) => (
            <ProductCard 
              key={index}
              title={product.title}
              description={product.description}
              image={product.image}
              url={product.url}
            />
          ))}
        </div>

        {/* Join Community Button */}
        <div className="pt-4">
          <a 
            href="https://discord.gg/H3T558gH"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-transparent border-2 border-black px-12 py-3 hover:bg-black hover:text-white transition-colors duration-200"
          >
            JOIN THE COMMUNITY
          </a>
        </div>
      </div>
    </div>
  );
}