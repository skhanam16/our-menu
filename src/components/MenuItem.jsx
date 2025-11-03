const MenuItem = ({id, title, category, price, img, desc}) => {
  return   <article className='menu-item'>
    <img src={img} alt={title} className='img' />
      <div className='item-info'>
        <header>
            <h2>{title}</h2>
             <span className='item-price'>${price}</span>
            <p className='item-text'>{desc}</p>
        </header>
     </div>
    </article>
}
export default MenuItem