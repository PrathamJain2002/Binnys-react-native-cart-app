import { Product } from '../types';

const categories = [
  'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports',
  'Beauty', 'Toys', 'Automotive', 'Health', 'Food'
];

const adjectives = [
  'Amazing', 'Fantastic', 'Premium', 'Deluxe', 'Super', 'Ultra',
  'Pro', 'Elite', 'Classic', 'Modern', 'Vintage', 'Trendy'
];

const nouns = [
  'Widget', 'Gadget', 'Device', 'Tool', 'Item', 'Product',
  'Accessory', 'Component', 'Module', 'System', 'Kit', 'Bundle'
];

export const generateMockProducts = (count: number): Product[] => {
  const products: Product[] = [];
  
  for (let i = 1; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    
    products.push({
      id: i,
      title: `${adjective} ${noun} ${i}`,
      price: Math.round((Math.random() * 1000 + 10) * 100) / 100, // $10-$1010
      description: `This is a high-quality ${category.toLowerCase()} product that offers excellent value for money. Perfect for everyday use and built to last.`,
      category,
      image: `https://picsum.photos/200/200?random=${i}`,
      rating: {
        rate: Math.round((Math.random() * 4 + 1) * 10) / 10, // 1.0-5.0
        count: Math.floor(Math.random() * 1000) + 10 // 10-1009
      }
    });
  }
  
  return products;
};

export const ITEM_HEIGHT = 100; // Fixed height for getItemLayout optimization
