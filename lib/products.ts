export type Category = "Hogar" | "Moda" | "Belleza" | "Tecnología" | "Papelería";

export type Product = {
  id: number;
  name: string;
  brand: string;
  price: string;
  category: Category;
  image: string;
  badge?: string;
  tone: string;
  rating: string;
};

export const categories: { name: Category; icon: string; count: string; color: string }[] = [
  { name: "Hogar", icon: "⌂", count: "128 hallazgos", color: "#e9e5de" },
  { name: "Moda", icon: "◌", count: "96 hallazgos", color: "#e9e2de" },
  { name: "Belleza", icon: "✳", count: "74 hallazgos", color: "#eee5e5" },
  { name: "Tecnología", icon: "⌁", count: "52 hallazgos", color: "#e2e7e6" },
  { name: "Papelería", icon: "✎", count: "38 hallazgos", color: "#e8e4ec" },
];

export const products: Product[] = [
  { id: 1, name: "Jarrón Aurora", brand: "Casa Nómada", price: "38,00 €", category: "Hogar", image: "photo-1578749556568-bc2c40e68b61", badge: "MÁS VENDIDO", tone: "warm", rating: "4.9" },
  { id: 2, name: "Bolso de diario Siena", brand: "Mora Studio", price: "64,00 €", category: "Moda", image: "photo-1584917865442-de89df76afd3", badge: "HECHO A MANO", tone: "peach", rating: "4.8" },
  { id: 3, name: "Lámpara Nube", brand: "Luz de Patio", price: "89,00 €", category: "Hogar", image: "photo-1507473885765-e6ed057f782c", tone: "cool", rating: "5.0" },
  { id: 4, name: "Ritual de mañana", brand: "Amapola Botánica", price: "32,00 €", category: "Belleza", image: "photo-1608248543803-ba4f8c70ae0b", badge: "NUEVO", tone: "green", rating: "4.9" },
  { id: 5, name: "Taza Tierra", brand: "Barro y Sal", price: "26,00 €", category: "Hogar", image: "photo-1514228742587-6b1558fcca3d", tone: "sand", rating: "4.7" },
  { id: 6, name: "Gafas Sol Nº 02", brand: "Soleil Atelier", price: "55,00 €", category: "Moda", image: "photo-1511499767150-a48a237f0083", badge: "EDICIÓN LIMITADA", tone: "rose", rating: "4.8" },
  { id: 7, name: "Auriculares Studio", brand: "Forma Audio", price: "119,00 €", category: "Tecnología", image: "photo-1505740420928-5e560c06d30e", tone: "cool", rating: "4.9" },
  { id: 8, name: "Cuaderno Moleskine", brand: "Papel de Domingo", price: "18,00 €", category: "Papelería", image: "photo-1544816155-12df9643f363", tone: "sand", rating: "4.8" },
];
