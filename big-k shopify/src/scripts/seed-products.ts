import { supabase } from '../lib/supabase';

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    stock: 50
  },
  {
    name: 'Smart Watch',
    description: 'Advanced fitness tracking smartwatch with heart rate monitor',
    price: 399.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    stock: 35
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable athletic shoes designed for long-distance running',
    price: 129.99,
    category: 'Fashion',
    image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    stock: 100
  },
  {
    name: 'Office Chair',
    description: 'Ergonomic office chair with lumbar support and adjustable height',
    price: 349.99,
    category: 'Furniture',
    image: 'https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.5,
    stock: 20
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip exercise mat perfect for yoga and pilates',
    price: 39.99,
    category: 'Sports',
    image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.4,
    stock: 150
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe',
    price: 89.99,
    category: 'Home',
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.3,
    stock: 45
  },
  {
    name: 'Organic Green Tea',
    description: 'Premium organic green tea leaves, 100 tea bags',
    price: 24.99,
    category: 'Food',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    stock: 200
  },
  {
    name: 'Laptop Backpack',
    description: 'Water-resistant laptop backpack with USB charging port',
    price: 59.99,
    category: 'Fashion',
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    stock: 75
  }
];

async function seedProducts() {
  try {
    console.log('Starting to seed products...');

    const { data: existingProducts, error: checkError } = await supabase
      .from('products')
      .select('id')
      .limit(1);

    if (checkError) {
      throw checkError;
    }

    if (existingProducts && existingProducts.length > 0) {
      console.log('Products already exist, skipping seed...');
      return;
    }

    const { data, error } = await supabase
      .from('products')
      .insert(sampleProducts)
      .select();

    if (error) {
      throw error;
    }

    console.log(`Successfully seeded ${data?.length} products!`);
  } catch (error) {
    console.error('Error seeding products:', error);
  }
}

seedProducts();
