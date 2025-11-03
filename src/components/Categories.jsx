const Categories = ({categories, filteredItems}) => {
  return (
     <div className='btn-container'>
        {categories.map((category) => {
            return <button type="button" 
            key={category} 
            className='btn-color'
            onClick={() => filteredItems(category)}>{category}</button>
        })}
    </div>
  )
}
export default Categories