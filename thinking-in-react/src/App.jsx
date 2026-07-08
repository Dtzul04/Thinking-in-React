import './App.css'
import { useState} from 'react'
 
// ProductCategoryRow component to display the product category
function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">{category}</th>
    </tr>
  )
}

// ProductRow component to display the product name and price
function ProductRow({ product }) {
  const name = product.stocked ? (
    product.name
  ) : (
    <span style={{ color: 'red' }}>{product.name}</span>
  )

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  )
}

function ProductTable({ products }) {
  const rows = []
  let lastCategory = null

  // Loop through the products and add the product category and product row to the rows array
  products.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow category={product.category} key={product.category} />
      )
    }
    rows.push(<ProductRow product={product} key={product.name} />)
    lastCategory = product.category
  })

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function SearchBar({ filterText, inStockOnly, onFilterTextChange, onInStockOnlyChange }) {
  return (
    <form>
      {/* Search bar for the filter text */}
      <input 
      type="text" 
      placeholder="Search..."
      value={filterText}
      onChange={(e) => onFilterTextChange(e.target.value)}
      />

      {/* Checkbox for the in stock only */}
      <label>
        <input 
        type="checkbox" 
        checked={inStockOnly}
        onChange={(e) => onInStockOnlyChange(e.target.checked)}
        /> Only show products in stock
      </label>
    </form>
  )
}

function FilterableProductTable({ products }) {
// State for the filter text and in stock only
const [filterText, setFilterText] = useState('');
const [inStockOnly, setInStockOnly] = useState(false);

// Filter the products based on the filter text and in stock only
const filteredproducts = products.filter((product) => {
  const matchesSearch = product.name.toLowerCase().includes(filterText.toLowerCase())
  const matchesStock = !inStockOnly || product.stocked
  return matchesSearch && matchesStock
})

  return (
    <div>
      <SearchBar 
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly} />

      <ProductTable 
      products={filteredproducts} 
      />
    </div>
  )
}  

// Dummy data from "Thinking in React" example
const PRODUCTS = [
  { category: 'Fruits', price: '$1', stocked: true, name: 'Apple' },
  { category: 'Fruits', price: '$1', stocked: true, name: 'Dragonfruit' },
  { category: 'Fruits', price: '$2', stocked: false, name: 'Passionfruit' },
  { category: 'Vegetables', price: '$2', stocked: true, name: 'Spinach' },
  { category: 'Vegetables', price: '$4', stocked: false, name: 'Pumpkin' },
  { category: 'Vegetables', price: '$1', stocked: true, name: 'Peas' },
]

// Main App component to render the FilterableProductTable
export default function App() {
  return <FilterableProductTable products={PRODUCTS} />
}
