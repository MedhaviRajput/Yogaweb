import img21 from "./assets/img21.png";
import img22 from "./assets/img22.png";
import img23 from "./assets/img23.png";

export default function Component4() {
    return (
        <div className="min-h-screen  flex items-center justify-center p-6" style={{ backgroundColor: '#E0DDD2' }}>
        <div className="max-w-6xl mx-auto sp-10">

            {/* Title */}

            <h2 className="text-3x1 md:text-4xl font-semibold text-center text-gray-800 mb-10">Ashtanga Practitioners
                 Intensive with Kino MacGregor and Tim Feldmann
            </h2>

            {/* Images */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <img src={img21} alt="Yoga training" className="w-full h-[320px] object-cover "/>

                <img src={img22} alt="Yoga group" className="w-full h-[320px] object-cover "/>

                <img src={img23} alt="Yoga certificate" className="w-full h-[320px] object-cover"/>

            </div>

        </div>
        </div>
    );
};
