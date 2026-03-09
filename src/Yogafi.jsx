import Yoga from './Yoga.jsx'
import Yogacontent from './Yogacontent.jsx'

export default function Yogafi(){
    return(
        <div className="min-h-screen bg-white flex items-center justify-center px-20">
      
      <div className="flex items-start gap-24 max-w-6xl text-center w-full">
            <Yogacontent/>
            <Yoga/>
        </div>
        </div>
    )
}