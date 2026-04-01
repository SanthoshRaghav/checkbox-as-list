import { useState } from 'react';
import './App.css';

const categories = [
  'beauty',
  'fragrances',
  'furniture',
  'groceries',
  'home-decoration',
  'kitchen-accessories',
  'laptops',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'mobile-accessories',
];

export default function App() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState('');

  const handleToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((i) => i !== category)
        : [...prev, category]
    );
  };

  const handleChange = (e) => {
    setMinPrice(e.target.value);
  };

  console.log(minPrice);

  return (
    <div className="container">
      <div className="categories">
        <ul>
          {categories.map((c) => (
            <li key={c}>
              <input
                id={c}
                type="checkbox"
                checked={selectedCategories.includes(c) || false}
                onChange={() => handleToggle(c)}
              />
              <label htmlFor={c}>{c}</label>
            </li>
          ))}
        </ul>
      </div>

      <input
        type="number"
        value={minPrice}
        placeholder="min price"
        onChange={handleChange}
      />
    </div>
  );
}
