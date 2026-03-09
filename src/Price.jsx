import Price_card from './Price_card.jsx'
import Price_card1 from './Price_card1.jsx'
export default function Price(){
    return (
    <div className="py-20 bg-mist"  style={{ backgroundColor: '#E0DDD2' }}>

      <h1 className="text-4xl font-bold text-center text-gray-800 mb-16">
        Find Your Perfect Plan
      </h1>

      <div className="max-w-5xl mx-auto flex justify-center gap-16">
    <Price_card/>
    <Price_card1/>
    </div>
    </div>

    );
};