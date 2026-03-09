import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactInfo() {

    return (

        <div className="flex items-center px-6">
      <div className="max-w-lg text-left">

                {/* Heading */}

                <h1 className="text-4xl font-semibold text-gray-900 leading-snug mb-10">
                    Guidance you can trust for a balanced mind
                </h1>

                {/* Contact List */}

                <div className="space-y-6 text-gray-600">

                    <div className="flex items-center gap-4">
                        <Phone className="w-5 h-5 text-gray-500" />
                        <span>+49 15214736919</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Mail className="w-5 h-5 text-gray-500" />
                        <span>smriti.ashtangyoga@gmail.com</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <MapPin className="w-5 h-5 text-gray-500" /><span>The Yoga Shala Düsseldorf.
                            Bogenstraße 22, 40227 Düsseldorf
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );
};