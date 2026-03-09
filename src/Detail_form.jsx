export default function Detail_form() {
  return (
      <div className="flex justify-center p-6">
      <div className="bg-white w-[420px] p-8 rounded-xl text-gray-800 text-left shadow border border-gray-200">
      
        {/* Full Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="yourname@xyz.com"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Phone */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="0987654321"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Select Class */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-2">
            Kind of Classes <span className="text-red-500">*</span>
          </label>
          <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option>Select...</option>
            <option>Personal Training</option>
            <option>Online Yoga</option>
            <option>Group Class</option>
          </select>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Additional Notes
          </label>
          <textarea
            rows="4"
            placeholder="Let us know about any preferences"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        {/* Button */}
        <div className="flex justify-end">
          <button className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-medium transition">
            Reserve My Spot
          </button>
        </div>

      </div>
    </div>
  );
}