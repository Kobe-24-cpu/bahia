import { useState } from "react";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, DollarSign } from "lucide-react";

interface Department {
  id: string;
  name: string;
  timeMin: number;
  timeMax: number;
  fee: number;
}

const departments: Department[] = [
  {
    id: "dakar",
    name: "Dakar",
    timeMin: 15,
    timeMax: 30,
    fee: 1000
  },
  {
    id: "pikine",
    name: "Pikine",
    timeMin: 20,
    timeMax: 40,
    fee: 1500
  },
  {
    id: "guediawaye",
    name: "Guédiawaye",
    timeMin: 25,
    timeMax: 45,
    fee: 1500
  },
  {
    id: "rufisque",
    name: "Rufisque",
    timeMin: 30,
    timeMax: 50,
    fee: 2000
  },
  {
    id: "keur-massar",
    name: "Keur Massar",
    timeMin: 35,
    timeMax: 60,
    fee: 2500
  }
];

export default function DeliveryEstimate() {
  const [selectedDept, setSelectedDept] = useState<string>("dakar");
  const selected = departments.find(d => d.id === selectedDept);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Estimation de <span className="text-orange-500">Livraison</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sélectionnez votre département pour connaître le temps et les frais de livraison
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Department Selection */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`p-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  selectedDept === dept.id
                    ? "bg-orange-500 text-white shadow-lg"
                    : "bg-white text-gray-900 border-2 border-gray-200 hover:border-orange-500"
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>

          {/* Delivery Details */}
          {selected && (
            <Card className="p-8 bg-white shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Time */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                    <Clock className="text-orange-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Temps de Livraison</h3>
                  <p className="text-3xl font-bold text-orange-500">
                    {selected.timeMin}-{selected.timeMax} min
                  </p>
                </div>

                {/* Fee */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <DollarSign className="text-green-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Frais de Livraison</h3>
                  <p className="text-3xl font-bold text-green-500">
                    {selected.fee.toLocaleString()} FCFA
                  </p>
                </div>

                {/* Location */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <MapPin className="text-blue-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Zone de Livraison</h3>
                  <p className="text-3xl font-bold text-blue-500">
                    {selected.name}
                  </p>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-gray-700">
                  <strong>Note:</strong> Les frais de livraison seront ajoutés à votre commande. 
                  Les délais sont estimés et peuvent varier selon le volume de commandes.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
