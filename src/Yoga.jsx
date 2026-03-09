import img11 from "./assets/Mask.png";
import img12 from "./assets/Mask1.png";
export default function Yoga(){
    return(
      
      <div className="relative bg-white  dshadow-m w-[420px]">

        {/* Main Yoga Image */}
        <img
          src={img12}
          alt="Yoga Pose"
          className="w-full h-full object-cover hover:scale-105 transition duration-300  "
        />

        {/* Instructor Circle */}
        <div className="absolute -left-20 bottom-30 w-50 h-50 rounded-full  border-white overflow-hidden shadow-lg">
          <img
            src={img11}
            alt="Instructor"
            className="w-full h-full hover:scale-105 transition duration-300 object-cover"
          />
        </div>

      </div>
    
    );
};