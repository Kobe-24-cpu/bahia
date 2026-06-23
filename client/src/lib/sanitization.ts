/**
 * Utilitaires de validation et nettoyage des données
 * Prévient les injections XSS, SQL et autres attaques
 */

/**
 * Nettoie une chaîne en supprimant les caractères potentiellement dangereux
 * @param input - Chaîne à nettoyer
 * @returns Chaîne nettoyée
 */
export function sanitizeString(input: string): string {
  if (!input || typeof input !== 'string') {
    return '';
  }

  // Supprime les balises HTML et les caractères de contrôle
  return input
    .replace(/[<>\"'`]/g, '') // Supprime les caractères HTML dangereux
    .replace(/[\x00-\x1F\x7F]/g, '') // Supprime les caractères de contrôle
    .trim()
    .slice(0, 255); // Limite la longueur à 255 caractères
}

/**
 * Valide et nettoie un numéro de téléphone sénégalais
 * @param phone - Numéro de téléphone
 * @returns Numéro validé ou null
 */
export function validatePhoneNumber(phone: string): string | null {
  if (!phone || typeof phone !== 'string') {
    return null;
  }

  // Supprime les espaces et caractères spéciaux
  const cleaned = phone.replace(/\D/g, '');

  // Vérifie que c'est un numéro sénégalais valide
  // Format: 221 + 9 chiffres (77, 78, 76, 70, 75, 33, 34)
  if (cleaned.length === 11 && cleaned.startsWith('221')) {
    const prefix = cleaned.substring(3, 5);
    const validPrefixes = ['77', '78', '76', '70', '75', '33', '34'];
    if (validPrefixes.includes(prefix)) {
      return `+${cleaned}`;
    }
  }

  // Format alternatif: 9 chiffres sans le préfixe pays
  if (cleaned.length === 9) {
    const prefix = cleaned.substring(0, 2);
    const validPrefixes = ['77', '78', '76', '70', '75', '33', '34'];
    if (validPrefixes.includes(prefix)) {
      return `+221${cleaned}`;
    }
  }

  return null;
}

/**
 * Valide une adresse email
 * @param email - Adresse email
 * @returns Email validé ou null
 */
export function validateEmail(email: string): string | null {
  if (!email || typeof email !== 'string') {
    return null;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const sanitized = sanitizeString(email);

  if (emailRegex.test(sanitized) && sanitized.length <= 254) {
    return sanitized;
  }

  return null;
}

/**
 * Nettoie une adresse
 * @param address - Adresse
 * @returns Adresse nettoyée
 */
export function sanitizeAddress(address: string): string {
  if (!address || typeof address !== 'string') {
    return '';
  }

  return address
    .replace(/[<>\"'`]/g, '')
    .replace(/[\x00-\x1F\x7F]/g, '')
    .trim()
    .slice(0, 500); // Limite à 500 caractères
}

/**
 * Valide un nom (prénom ou nom de famille)
 * @param name - Nom
 * @returns Nom validé ou null
 */
export function validateName(name: string): string | null {
  if (!name || typeof name !== 'string') {
    return null;
  }

  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
  const sanitized = sanitizeString(name);

  if (nameRegex.test(sanitized)) {
    return sanitized;
  }

  return null;
}

/**
 * Valide et nettoie les détails de commande
 * @param details - Détails de commande
 * @returns Détails nettoyés
 */
export function sanitizeOrderDetails(details: string): string {
  if (!details || typeof details !== 'string') {
    return '';
  }

  return details
    .replace(/[<>\"'`]/g, '')
    .replace(/[\x00-\x1F\x7F]/g, '')
    .trim()
    .slice(0, 1000); // Limite à 1000 caractères
}

/**
 * Valide les données du formulaire de commande
 * @param data - Données du formulaire
 * @returns Objet avec erreurs ou données validées
 */
export interface OrderFormValidation {
  isValid: boolean;
  errors: Record<string, string>;
  data?: {
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    orderDetails: string;
  };
}

export function validateOrderForm(data: {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  orderDetails: string;
}): OrderFormValidation {
  const errors: Record<string, string> = {};

  // Valide le prénom
  const firstName = validateName(data.firstName);
  if (!firstName) {
    errors.firstName = 'Prénom invalide (2-50 caractères, lettres uniquement)';
  }

  // Valide le nom
  const lastName = validateName(data.lastName);
  if (!lastName) {
    errors.lastName = 'Nom invalide (2-50 caractères, lettres uniquement)';
  }

  // Valide le téléphone
  const phone = validatePhoneNumber(data.phone);
  if (!phone) {
    errors.phone = 'Numéro de téléphone sénégalais invalide';
  }

  // Valide l'adresse
  const address = sanitizeAddress(data.address);
  if (!address || address.length < 5) {
    errors.address = 'Adresse invalide (minimum 5 caractères)';
  }

  // Nettoie les détails de commande
  const orderDetails = sanitizeOrderDetails(data.orderDetails);

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    data: {
      firstName: firstName!,
      lastName: lastName!,
      phone: phone!,
      address,
      orderDetails
    }
  };
}

/**
 * Échappe les caractères spéciaux pour l'affichage HTML
 * @param str - Chaîne à échapper
 * @returns Chaîne échappée
 */
export function escapeHtml(str: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return str.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Valide et nettoie les données du panier
 * @param item - Article du panier
 * @returns Article validé ou null
 */
export interface CartItemValidation {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
}

export function validateCartItem(item: any): CartItemValidation | null {
  if (!item || typeof item !== 'object') {
    return null;
  }

  // Valide l'ID
  if (!item.id || typeof item.id !== 'string' || item.id.length > 50) {
    return null;
  }

  // Valide le nom
  const name = sanitizeString(item.name);
  if (!name || name.length < 2) {
    return null;
  }

  // Valide le prix
  const price = parseFloat(item.price);
  if (isNaN(price) || price < 0 || price > 1000000) {
    return null;
  }

  // Valide la quantité
  const quantity = parseInt(item.quantity, 10);
  if (isNaN(quantity) || quantity < 1 || quantity > 1000) {
    return null;
  }

  // Valide la catégorie (optionnel)
  let category: string | undefined;
  if (item.category) {
    category = sanitizeString(item.category);
    if (category.length > 50) {
      category = undefined;
    }
  }

  return {
    id: item.id,
    name,
    price,
    quantity,
    category
  };
}
