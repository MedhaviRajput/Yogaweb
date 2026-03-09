export default function Content(){
    return(
      
    <div className="max-w-lg mx-auto p-8 text-left  rounded-xl">
      
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Upcoming Retreat
      </h2>

      <h3 className="text-xl font-semibold leading-relaxed text-gray-800 mb-4">
        Discover Stillness in the Mountains: <br />
        A Week-Long Yoga Retreat in Leh, <br/>India (April 2026).
      </h3>

      <p className="text-gray-600 mb-6 leading-relaxed">
        Ladakh, India isn’t a place you visit. It’s a place that works on you.
        This retreat is an invitation to slow your body down, soften your nervous
        system and let the nature re-calibrate something deeper.
      </p>

      <div className="mb-6">
        <h4 className="font-semibold mb-2e text-olive-950">Inclusions:</h4>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>Yoga, breathwork, journaling, meditation with the monk, sound healing, ayurvedic view of life</li>
          <li>Witness Ladakh through unhurried sightseeing</li>
          <li>Leave space for Rest, Reflection and Silence</li>
          <li>A small group & a mindfully planned wellness retreat. A landscape that changes you.</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2 text-olive-950">Details:</h4>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>12th – 16th April 2026</li>
          <li>Limited spots</li>
          <li>Prices starting – 1500 Euros (including all meals, accommodation and airport transfers)</li>
          <li>Optional to add visit to The Taj Mahal Agra</li>
        </ul>
      </div>

      <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-medium transition">
        Know more about Retreat
      </button>

    </div>
    );
};