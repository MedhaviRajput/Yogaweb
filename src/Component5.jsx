import ContactInfo from "./ContactInfo.jsx"
import Detail_form from "./Detail_form.jsx"

export default function Component5(){
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-20">
      
      <div className="flex items-start gap-24 max-w-6xl w-full">
        <ContactInfo />
        <Detail_form />
      </div>

    </div>
    )
}