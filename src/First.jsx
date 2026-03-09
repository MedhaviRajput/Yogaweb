import Content from './Content.jsx'
import Image_div from './Image_div.jsx'
export default function First(){
    return(
         <div className="min-h-screen bg-white flex items-center justify-center px-20" style={{ backgroundColor: '#E0DDD2' }}>

            <div className="flex items-start gap-20 max-w-6xl w-full">

         <Content/>
         <Image_div/>
         </div>
         </div>
    );
};