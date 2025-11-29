# Mozza Pizza - Site Web Moderne

Site web moderne et responsive pour Mozza Pizza, un restaurant de pizza local à Gatineau, Québec.

![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.3-38B2AC)

## 🌟 Caractéristiques

- 🎨 Design moderne et vibrant avec animations Framer Motion
- 📱 Entièrement responsive (mobile, tablette, desktop)
- ⚡ Construit avec Next.js 14+ et TypeScript
- 🎭 Animations fluides et interactions utilisateur
- 🍕 Menu complet avec 84+ items réels de Mozza Pizza
- 🎨 Palette de couleurs personnalisée (Rouge #BF2B00, Jaune #FFAD01)
- 🔤 Typographie Google Fonts (Bree Serif, Inter)

## 🚀 Installation

1. Cloner le repository:
```bash
git clone <your-repo-url>
cd mozza-pizza
```

2. Installer les dépendances:
```bash
npm install
```

3. Lancer le serveur de développement:
```bash
npm run dev
```

4. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

## 📦 Scripts

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée une version de production
- `npm start` - Démarre le serveur de production
- `npm run lint` - Vérifie le code avec ESLint

## 🌐 Déploiement sur Vercel

Le moyen le plus simple de déployer votre app Next.js est d'utiliser la [plateforme Vercel](https://vercel.com).

### Étapes de déploiement:

1. Push votre code sur GitHub
2. Connectez-vous à [Vercel](https://vercel.com)
3. Importez votre repository GitHub
4. Vercel détectera automatiquement Next.js et configurera le build
5. Cliquez sur "Deploy"

Votre site sera en ligne en quelques minutes!

## 📋 Structure du Menu

Le menu contient les catégories suivantes:

1. **Spécial Petites** (2 items) - Small pizza combo deals
2. **Spécial Moyennes** (3 items) - Medium pizza combo deals
3. **Spécial Grandes** (3 items) - Large pizza combo deals
4. **Spécial X-Grandes** (3 items) - Extra-large pizza combo deals
5. **Pizzas** (25 items) - All pizza varieties with 4 sizes each
6. **Entrées** (17 items) - Appetizers and sides
7. **Salades** (2 items) - Salads
8. **Wraps** (3 items) - Wrap options
9. **Pâtes Savoureuses** (1 item) - Pasta dishes
10. **Ailes de Poulet** (1 item) - Chicken wings with size options
11. **Doigts De Poulet** (1 item) - Chicken fingers
12. **Sandwichs Roulés Chauds** (1 item) - Hot rolled sandwiches
13. **Sous-Marin Chaud** (7 items) - Hot submarines
14. **Desserts** (2 items) - Desserts
15. **Liqueurs** (13 items) - Beverages

## Data Structure

### MenuItem
Each menu item has the following structure:

```typescript
{
  "name": string,
  "description": string,
  "price"?: number,        // For single-price items
  "sizes"?: [              // For items with multiple sizes
    {
      "size": string,
      "price": number
    }
  ]
}
```

### Example Items

**Single Price Item:**
```json
{
  "name": "Poutine",
  "description": "",
  "price": 11.99
}
```

**Multi-Size Item (Pizza):**
```json
{
  "name": "Mozzarella Pizza",
  "description": "Sauce, mozzarella.",
  "sizes": [
    { "size": "Petite", "price": 14.95 },
    { "size": "Moyenne", "price": 21.45 },
    { "size": "Grande", "price": 27.95 },
    { "size": "X-Grande", "price": 31.45 }
  ]
}
```

## Usage

### 1. Import the Component

```tsx
import Menu from './Menu';
import './Menu.css';

function App() {
  return (
    <div className="App">
      <Menu />
    </div>
  );
}
```

### 2. Access Raw Data

```typescript
import menuData from './menu-data.json';
import { MenuData } from './menu-types';

const data: MenuData = menuData;

// Get all pizzas
const pizzas = data.categories.find(cat => cat.name === 'Pizzas');

// Get all items with single prices
const singlePriceItems = data.categories
  .flatMap(cat => cat.items)
  .filter(item => item.price !== undefined);
```

### 3. Custom Implementation

You can use the JSON data and types to build your own custom menu component:

```tsx
import React from 'react';
import menuData from './menu-data.json';
import { MenuData, MenuItem } from './menu-types';

const CustomMenu: React.FC = () => {
  const data: MenuData = menuData;

  return (
    <div>
      {data.categories.map(category => (
        <div key={category.name}>
          <h2>{category.name}</h2>
          {category.items.map(item => (
            <div key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              {/* Add your custom rendering logic */}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
```

## Features

- All 83 menu items extracted and structured
- Complete pricing information including size variations
- TypeScript types for type-safe development
- Responsive React component with navigation
- Clean, customizable CSS styling
- French language (original menu language)

## Customization

### Styling
Edit `Menu.css` to customize colors, fonts, and layout. The current styling uses:
- Primary color: #f30016 (Mozza Pizza red)
- Font: 'Oxygen' (matching the original site)

### Component
The `Menu.tsx` component can be customized to:
- Add filtering/search functionality
- Include images for menu items
- Add shopping cart integration
- Translate to other languages
- Add allergen information

## Notes

- All prices are in Canadian dollars (CAD)
- Menu content is in French
- Data extracted from: https://mozzapizzagatineau.com/?p=menu&lang=fr
- Data extraction date: 2025-11-28

## License

This menu data is provided for development purposes. All menu items, descriptions, and pricing are property of Mozza Pizza Gatineau.
