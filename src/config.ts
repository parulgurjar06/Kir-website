export const PHONE_DISPLAY = '+91 70004 43635';
export const PHONE_TEL = '+917000443635';
export const WHATSAPP_NUMBER = '917000443635';

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const ADDRESS = '25 Gurukripa Regency, Indore, Madhya Pradesh, India';
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
export const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
