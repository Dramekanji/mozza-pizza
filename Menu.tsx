import React from 'react';
import { MenuData, MenuCategory, MenuItem } from './menu-types';
import menuData from './menu-data.json';

// Format price in Canadian dollars
const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

// Menu Item Component
const MenuItemComponent: React.FC<{ item: MenuItem }> = ({ item }) => {
  return (
    <div className="menu-item">
      <div className="item-header">
        <h3 className="item-name">{item.name}</h3>
      </div>

      {item.description && (
        <p className="item-description">{item.description}</p>
      )}

      <div className="item-pricing">
        {item.price !== undefined ? (
          <span className="single-price">{formatPrice(item.price)}</span>
        ) : item.sizes ? (
          <div className="size-options">
            {item.sizes.map((size, index) => (
              <div key={index} className="size-option">
                <span className="size-label">{size.size}</span>
                <span className="size-price">{formatPrice(size.price)}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// Menu Category Component
const CategorySection: React.FC<{ category: MenuCategory }> = ({ category }) => {
  return (
    <section className="menu-category">
      <h2 className="category-title">{category.name}</h2>
      <div className="category-items">
        {category.items.map((item, index) => (
          <MenuItemComponent key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

// Main Menu Component
const Menu: React.FC = () => {
  const data = menuData as MenuData;

  return (
    <div className="mozza-menu">
      <header className="menu-header">
        <h1>Mozza Pizza Menu</h1>
      </header>

      <nav className="menu-navigation">
        {data.categories.map((category, index) => (
          <a
            key={index}
            href={`#category-${index}`}
            className="nav-link"
          >
            {category.name}
          </a>
        ))}
      </nav>

      <main className="menu-content">
        {data.categories.map((category, index) => (
          <div key={index} id={`category-${index}`}>
            <CategorySection category={category} />
          </div>
        ))}
      </main>
    </div>
  );
};

export default Menu;
