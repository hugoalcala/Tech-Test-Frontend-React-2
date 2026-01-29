import { useState } from 'react';
import './SizeSelector.css';

export function SizeSelector() {
  const sizes = ["XS", "S", "M", "L", "XL"];
  const [selectedSize, setSelectedSize] = useState(null);

  return (
    <div className="size-selector">
      <h2>Select your size</h2>
      
      <div className="buttons-container">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => size !== "XL" && setSelectedSize(size)}
            disabled={size === "XL"}
            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
          >
            {size}
          </button>
        ))}
      </div>

      <p className="message">
        {selectedSize ? `Selected size: ${selectedSize}` : "Please select a size"}
      </p>

      {selectedSize && (
        <button 
          onClick={() => setSelectedSize(null)}
          className="clear-btn"
        >
          Clear selection
        </button>
      )}
    </div>
  );
}
