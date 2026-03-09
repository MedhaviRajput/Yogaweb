import Icon from "./assets/Icon.png";
export default function Price_card() {
  const plans = [
    "1 x 60 Minutes = €80",
    "3 x 60 Minutes = €230",
    "5 x 60 Minutes = €360",
    "10 x 60 Minutes = €680",
  ];

  return (
    <div className=" flex items-center justify-center ">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-[350px] min-h-[480px] border bg-gold-white" style={{ background: 'linear-gradient(to bottom, #A4945A 0%, #FFFFFF 20%, #FFFFFF 100%)' }}>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg mb-4">
          <img src={Icon} alt="icon" className="w-10 h-10 object-contain" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2 text-taupe-900">Personal Training Online</h2>

        {/* Description */}
        <p className="text-gray-500 text-base leading-relaxed mb-4">
          Private guided practice from the comfort of your home,with full attention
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
        <button className="w-full border border-gray-300 rounded-lg py-2 hover:bg-gray-100 transition">
          Get Started
        </button>

      </div>
    </div>
  );
}