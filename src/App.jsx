import { useState } from 'react'
import Title from './components/Title'
import Categories from './components/Categories'
import Menu from './components/Menu'
import menu from './data'
import './App.css'

function App() {
const [menuItems, setMenuItems] = useState(menu);
const allCategories = menu.map((item) => item.category);
const uniqueCategories = new Set(allCategories);
const newCategories = ['all', ...uniqueCategories];
// console.log(newCategories);

const [categories, setCategories] = useState(newCategories);
// console.log(categories);
const filteredItems =  (category) => {
  if(category === 'all'){
    setMenuItems(menu);
    return;
  }
  // console.log(category);
  const newItems = menu.filter((item) => item.category === category);
  // console.log(newItems);
  setMenuItems(newItems)

}

  return <main>
    <section className='menu'>
      <Title text="Our Menu" />
      <Categories categories={categories} filteredItems={filteredItems} />
      <Menu menuItems={menuItems} />
  </section>
  </main>
}

export default App
