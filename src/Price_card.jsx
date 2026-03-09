import Icon1 from "./assets/Icon1.png";
export default function Price_card() {
  const plans = [
    "1 x 60 Minutes = €90",
    "3 x 60 Minutes = €250",
    "5 x 60 Minutes = €400",
    "10 x 60 Minutes = €800",
  ];

  return (
    <div className="flex items-center justify-center  ">
      <div className="bg-white rounded-2xl shadow-lg p-8 border w-[350px] min-h-[480px] ">
        
         {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg mb-4">
          <img src={Icon1} alt="icon" className="w-10 h-10 object-contain" />
        </div>


        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2 text-taupe-900">Personal Training</h2>

        {/* Description */}
        <p className="text-gray-500 text-base leading-relaxed mb-4">
          A great starting point for those new to yoga, offering foundational classes
        </p>

        {/* Pricing list */}
        <ul className="space-y-4 mb-8">
          {plans.map((plan, index) => (
            <li key={index} className="flex items-center text-gray-700 text-base">
              <span className="text-green-500 mr-2">✔</span>
              {plan}
            </li>
          ))}
        </ul>

        {/* Button */}
        <button className="w-full bg-olive-50 text-Mist-900 border border-gray-300 rounded-lg py-2 hover:bg-gray-100 transition">
          Get Started
        </button>

      </div>
    </div>
  );
}