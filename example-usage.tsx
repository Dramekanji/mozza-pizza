// Example usage patterns for Mozza Pizza menu data

import React, { useState } from 'react';
import menuData from './menu-data.json';
import { MenuData, MenuItem, MenuCategory } from './menu-types';

// ============================================================================
// Example 1: Filter menu items by category
// ============================================================================

export const PizzaOnly: React.FC = () => {
  const data = menuData as MenuData;
  const pizzas = data.categories.find(cat => cat.name === 'Pizzas');

  return (
    <div>
      <h1>Our Pizzas</h1>
      {pizzas?.items.map((pizza, index) => (
        <div key={index}>
          <h3>{pizza.name}</h3>
          <p>{pizza.description}</p>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// Example 2: Search functionality
// ============================================================================

export const MenuSearch: React.FC = () => {
  const data = menuData as MenuData;
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = data.categories
    .flatMap(category =>
      category.items
        .filter(item =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map(item => ({ ...item, category: category.name }))
    );

  return (
    <div>
      <input
        type="text"
        placeholder="Search menu..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div>
        {searchResults.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// Example 3: Price range filter
// ============================================================================

export const MenuByPriceRange: React.FC<{ min: number; max: number }> = ({ min, max }) => {
  const data = menuData as MenuData;

  const itemsInRange = data.categories.flatMap(category =>
    category.items.filter(item => {
      if (item.price !== undefined) {
        return item.price >= min && item.price <= max;
      }
      if (item.sizes) {
        // Check if any size falls in the range
        return item.sizes.some(size => size.price >= min && size.price <= max);
      }
      return false;
    }).map(item => ({ ...item, category: category.name }))
  );

  return (
    <div>
      <h2>Items between ${min} - ${max}</h2>
      {itemsInRange.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>Category: {item.category}</p>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// Example 4: Shopping cart implementation
// ============================================================================

interface CartItem {
  name: string;
  size?: string;
  price: number;
  quantity: number;
}

export const ShoppingCart: React.FC = () => {
  const data = menuData as MenuData;
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: MenuItem, size?: string) => {
    const price = size
      ? item.sizes?.find(s => s.size === size)?.price || 0
      : item.price || 0;

    const existingItem = cart.find(
      cartItem => cartItem.name === item.name && cartItem.size === size
    );

    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.name === item.name && cartItem.size === size
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { name: item.name, size, price, quantity: 1 }]);
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.map((item, index) => (
        <div key={index}>
          <span>{item.name}</span>
          {item.size && <span> - {item.size}</span>}
          <span> x {item.quantity}</span>
          <span> = ${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

// ============================================================================
// Example 5: Category navigation
// ============================================================================

export const CategoryNav: React.FC = () => {
  const data = menuData as MenuData;
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | null>(
    data.categories[0]
  );

  return (
    <div>
      <nav>
        {data.categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(category)}
            style={{
              fontWeight: selectedCategory?.name === category.name ? 'bold' : 'normal'
            }}
          >
            {category.name}
          </button>
        ))}
      </nav>

      {selectedCategory && (
        <div>
          <h2>{selectedCategory.name}</h2>
          {selectedCategory.items.map((item, index) => (
            <div key={index}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              {item.price && <p>${item.price}</p>}
              {item.sizes && (
                <div>
                  {item.sizes.map((size, sizeIndex) => (
                    <div key={sizeIndex}>
                      {size.size}: ${size.price}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Example 6: Get statistics
// ============================================================================

export const getMenuStats = () => {
  const data = menuData as MenuData;

  return {
    totalCategories: data.categories.length,
    totalItems: data.categories.reduce((sum, cat) => sum + cat.items.length, 0),
    itemsWithSizes: data.categories.reduce(
      (sum, cat) => sum + cat.items.filter(item => item.sizes).length,
      0
    ),
    itemsWithSinglePrice: data.categories.reduce(
      (sum, cat) => sum + cat.items.filter(item => item.price !== undefined).length,
      0
    ),
    averagePrice: (() => {
      let total = 0;
      let count = 0;
      data.categories.forEach(cat => {
        cat.items.forEach(item => {
          if (item.price !== undefined) {
            total += item.price;
            count++;
          } else if (item.sizes) {
            // Use average of sizes
            const avg = item.sizes.reduce((sum, size) => sum + size.price, 0) / item.sizes.length;
            total += avg;
            count++;
          }
        });
      });
      return count > 0 ? total / count : 0;
    })(),
  };
};

// Example usage:
// const stats = getMenuStats();
// console.log(stats);
