import img1 from "./assets/Frame 2147256725.png";
import img2 from "./assets/Frame 2147256726.png";
import img3 from "./assets/Frame 2147256727.png";

export default function Image_div(){
    return (
        
      <div className="relative w-[700px] h-[600px]">

        {/* Top Image */}
        <img
          src={img1}
          alt="room"
          className="absolute top-0 left-10 w-80  shadow-lg"
        />

        {/* Middle Image */}
        <img
          src={img2}
          alt="window view"
          className="absolute top-40 left-40 w-96 shadow-xl"
        />

        {/* Bottom Image */}
        <img
          src={img3}
          alt="house"
          className="absolute bottom-0 left-20 w-80 shadow-lg"
        />

      </div>
    
        
    
  );
};

