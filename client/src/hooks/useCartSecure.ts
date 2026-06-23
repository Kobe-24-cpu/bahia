import { useState, useEffect } from 'react';
import { validateCartItem, CartItemValidation } from '@/lib/sanitization';

const CART_STORAGE_KEY = 'bahia_cart';
const MAX_CART_SIZE = 100; // Limite le nombre d'articles
const MAX_STORAGE_SIZE = 1048576; // 1MB limite

export interface CartItem extends CartItemValidation {}

/**
 * Hook de Panier Sécurisé
 * Inclut validation des données, limite de taille et protection contre les attaques
 */
export function useCartSecure() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Charger le panier depuis localStorage au montage avec validation
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        // Vérifie la taille du stockage
        if (savedCart.length > MAX_STORAGE_SIZE) {
          setError('Panier trop volumineux');
          return;
        }

        const parsed = JSON.parse(savedCart);
        
        // Valide que c'est un tableau
        if (!Array.isArray(parsed)) {
          setError('Format de panier invalide');
          return;
        }

        // Valide chaque article
        const validatedItems: CartItem[] = [];
        for (const item of parsed) {
          const validated = validateCartItem(item);
          if (validated) {
            validatedItems.push(validated);
          }
        }

        // Limite le nombre d'articles
        if (validatedItems.length > MAX_CART_SIZE) {
          validatedItems.splice(MAX_CART_SIZE);
        }

        setItems(validatedItems);
        setError(null);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du panier:', error);
      setError('Erreur lors du chargement du panier');
      setItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Sauvegarder le panier dans localStorage avec validation
  useEffect(() => {
    if (!isLoaded) return;

    try {
      const serialized = JSON.stringify(items);
      
      // Vérifie la taille avant de sauvegarder
      if (serialized.length > MAX_STORAGE_SIZE) {
        setError('Panier trop volumineux pour être sauvegardé');
        return;
      }

      localStorage.setItem(CART_STORAGE_KEY, serialized);
      setError(null);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du panier:', error);
      setError('Erreur lors de la sauvegarde du panier');
    }
  }, [items, isLoaded]);

  const addItem = (item: CartItem) => {
    try {
      // Valide l'article avant de l'ajouter
      const validated = validateCartItem(item);
      if (!validated) {
        setError('Article invalide');
        return;
      }

      setItems(prevItems => {
        // Vérifie la limite du nombre d'articles
        if (prevItems.length >= MAX_CART_SIZE) {
          setError(`Limite de ${MAX_CART_SIZE} articles atteinte`);
          return prevItems;
        }

        const existingItem = prevItems.find(i => i.id === validated.id);
        if (existingItem) {
          // Vérifie que la nouvelle quantité ne dépasse pas la limite
          const newQuantity = existingItem.quantity + (validated.quantity || 1);
          if (newQuantity > 1000) {
            setError('Quantité maximale dépassée');
            return prevItems;
          }

          return prevItems.map(i =>
            i.id === validated.id
              ? { ...i, quantity: newQuantity }
              : i
          );
        }

        return [...prevItems, { ...validated, quantity: validated.quantity || 1 }];
      });

      setError(null);
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
      setError('Erreur lors de l\'ajout au panier');
    }
  };

  const removeItem = (id: string) => {
    try {
      // Valide l'ID
      if (!id || typeof id !== 'string' || id.length > 50) {
        setError('ID d\'article invalide');
        return;
      }

      setItems(prevItems => prevItems.filter(i => i.id !== id));
      setError(null);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setError('Erreur lors de la suppression');
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    try {
      // Valide l'ID
      if (!id || typeof id !== 'string' || id.length > 50) {
        setError('ID d\'article invalide');
        return;
      }

      // Valide la quantité
      const parsedQuantity = parseInt(String(quantity), 10);
      if (isNaN(parsedQuantity) || parsedQuantity < 0 || parsedQuantity > 1000) {
        setError('Quantité invalide');
        return;
      }

      if (parsedQuantity === 0) {
        removeItem(id);
      } else {
        setItems(prevItems =>
          prevItems.map(i =>
            i.id === id ? { ...i, quantity: parsedQuantity } : i
          )
        );
      }

      setError(null);
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      setError('Erreur lors de la mise à jour');
    }
  };

  const clearCart = () => {
    try {
      setItems([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      setError(null);
    } catch (error) {
      console.error('Erreur lors du vidage du panier:', error);
      setError('Erreur lors du vidage du panier');
    }
  };

  const getTotal = () => {
    try {
      return items.reduce((total, item) => {
        const itemTotal = item.price * item.quantity;
        // Vérifie les débordements numériques
        if (!isFinite(itemTotal)) {
          return total;
        }
        return total + itemTotal;
      }, 0);
    } catch (error) {
      console.error('Erreur lors du calcul du total:', error);
      return 0;
    }
  };

  const getItemCount = () => {
    try {
      return items.reduce((count, item) => count + item.quantity, 0);
    } catch (error) {
      console.error('Erreur lors du calcul du nombre d\'articles:', error);
      return 0;
    }
  };

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
    isLoaded,
    error
  };
}
