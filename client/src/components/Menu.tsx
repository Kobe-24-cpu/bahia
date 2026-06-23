import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "tacos" | "paninis" | "sides";
  popular?: boolean;
  icon: string;
}

interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

const viandes: CustomizationOption[] = [
  { id: "chicken-curry", name: "Chicken Curry", price: 0 },
  { id: "merguez", name: "Merguez", price: 0 },
  { id: "cordon-bleu", name: "Cordon Bleu", price: 500 },
  { id: "escalope", name: "Escalope", price: 500 },
  { id: "jambon", name: "Jambon", price: 500 },
  { id: "beef", name: "Beef", price: 0 },
  { id: "chicken", name: "Chicken", price: 0 },
  { id: "fish", name: "Fish", price: 500 }
];

const sauces: CustomizationOption[] = [
  { id: "samurai", name: "Samouraï", price: 0 },
  { id: "ketchup", name: "Ketchup", price: 0 },
  { id: "mayo", name: "Mayonnaise", price: 0 },
  { id: "chili-thai", name: "Chili-Thaï", price: 0 },
  { id: "bbq", name: "Barbecue", price: 0 },
  { id: "curry", name: "Curry", price: 0 }
];

const supplements: CustomizationOption[] = [
  { id: "jambon-supp", name: "Jambon", price: 500 },
  { id: "cheddar", name: "Cheddar", price: 500 },
  { id: "oeuf", name: "Oeuf", price: 500 },
  { id: "mais", name: "Maïs", price: 500 },
  { id: "olives", name: "Olives", price: 500 },
  { id: "avocat", name: "Avocat", price: 500 }
];

const menuItems: MenuItem[] = [
  {
    id: "taco-beef",
    name: "Taco Beef Premium",
    description: "Viande grillée, oignons, cilantro, sauce spéciale",
    price: 2500,
    category: "tacos",
    popular: true,
    icon: "🌮"
  },
  {
    id: "taco-chicken",
    name: "Taco Poulet Croustillant",
    description: "Poulet frit, laitue, tomate, sauce blanche",
    price: 2000,
    category: "tacos",
    icon: "🌮"
  },
  {
    id: "taco-fish",
    name: "Taco Poisson",
    description: "Poisson grillé, avocat, citron, épices",
    price: 2800,
    category: "tacos",
    popular: true,
    icon: "🌮"
  },
  {
    id: "panini-beef",
    name: "Panini Beef Cheese",
    description: "Viande grillée, fromage fondu, légumes",
    price: 3000,
    category: "paninis",
    popular: true,
    icon: "🥪"
  },
  {
    id: "panini-chicken",
    name: "Panini Poulet BBQ",
    description: "Poulet BBQ, fromage, oignons rouges",
    price: 2500,
    category: "paninis",
    icon: "🥪"
  },
  {
    id: "panini-veggie",
    name: "Panini Végétarien",
    description: "Légumes grillés, fromage, sauce pesto",
    price: 2200,
    category: "paninis",
    icon: "🥪"
  },
  {
    id: "sides-fries",
    name: "Frites Croustillantes",
    description: "Frites dorées, sel, sauce au choix",
    price: 1000,
    category: "sides",
    icon: "🍟"
  },
  {
    id: "sides-nachos",
    name: "Nachos Fromage",
    description: "Nachos croustillants, fromage fondu, salsa",
    price: 1500,
    category: "sides",
    icon: "🧀"
  }
];

export default function Menu() {
  const { addItem } = useCart();
  const tacos = menuItems.filter(item => item.category === "tacos");
  const paninis = menuItems.filter(item => item.category === "paninis");
  const sides = menuItems.filter(item => item.category === "sides");

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category
    });
  };

  const handleAddCustomization = (option: CustomizationOption, type: string) => {
    addItem({
      id: `${type}-${option.id}`,
      name: `${type === 'viande' ? 'Viande' : type === 'sauce' ? 'Sauce' : 'Supplément'}: ${option.name}`,
      price: option.price,
      quantity: 1,
      category: type
    });
  };

  const renderMenuItems = (items: MenuItem[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <Card
          key={item.id}
          className="hover:shadow-lg transition-all duration-300 border-0 hover:-translate-y-1"
          style={{backgroundColor: '#1e293b'}}
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <span className="text-4xl">{item.icon}</span>
              {item.popular && (
                <Badge className="bg-orange-500 text-white">Populaire</Badge>
              )}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
            <p className="text-white/80 text-sm mb-4">{item.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-2xl font-bold text-orange-500">
                {item.price.toLocaleString()} FCFA
              </span>
              <button 
                onClick={() => handleAddToCart(item)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre <span className="text-orange-500">Menu</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de tacos et paninis préparés avec les meilleurs ingrédients
          </p>
        </div>

        {/* Tacos Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <span className="text-3xl">🌮</span> Tacos
          </h3>
          {renderMenuItems(tacos)}
        </div>

        {/* Paninis Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <span className="text-3xl">🥪</span> Paninis
          </h3>
          {renderMenuItems(paninis)}
        </div>

        {/* Sides Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <span className="text-3xl">🍟</span> Accompagnements
          </h3>
          {renderMenuItems(sides)}
        </div>

        {/* Customization Section */}
        <div className="mt-24 pt-16 border-t-2 border-gray-200">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
            Personnalisez Votre <span className="text-orange-500">Tacos</span>
          </h2>

          {/* Viandes */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-3xl">🥩</span> Viandes au Choix
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {viandes.map((viande) => (
                <div key={viande.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-orange-500 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{viande.name}</span>
                    {viande.price > 0 && <span className="text-orange-500 font-bold">+{viande.price} F</span>}
                  </div>
                  <button
                    onClick={() => handleAddCustomization(viande, 'viande')}
                    className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sauces */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-3xl">🌶️</span> Sauces au Choix
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {sauces.map((sauce) => (
                <div key={sauce.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-orange-500 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{sauce.name}</span>
                    {sauce.price > 0 && <span className="text-orange-500 font-bold">+{sauce.price} F</span>}
                  </div>
                  <button
                    onClick={() => handleAddCustomization(sauce, 'sauce')}
                    className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Supplements */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-3xl">✨</span> Suppléments
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {supplements.map((supplement) => (
                <div key={supplement.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-orange-500 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{supplement.name}</span>
                    {supplement.price > 0 && <span className="text-orange-500 font-bold">+{supplement.price} F</span>}
                  </div>
                  <button
                    onClick={() => handleAddCustomization(supplement, 'supplement')}
                    className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
