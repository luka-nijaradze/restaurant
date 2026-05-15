import './Menu.css'

const dishes = [
  {
    name: 'Khachapuri',
    desc: 'Traditional cheese-filled bread with a soft egg yolk center',
    price: '$14.90',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80',
  },
  {
    name: 'Khinkali',
    desc: 'Juicy spiced meat dumplings served with black pepper',
    price: '$12.90',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    name: 'Shashlik',
    desc: 'Marinated grilled pork skewers with pomegranate sauce',
    price: '$18.90',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80',
  },
  {
    name: 'Lobio',
    desc: 'Slow-cooked red beans with herbs and walnut',
    price: '$11.90',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
  },
  {
    name: 'Ostri',
    desc: 'Spicy beef stew with tomatoes and fresh cilantro',
    price: '$16.90',
    image: 'https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&q=80',
  },
  {
    name: 'Churchkhela',
    desc: 'Traditional Georgian walnut candy dipped in grape must',
    price: '$7.90',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80',
  },
]

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="menu-header">
        <span className="section-label">Our Menu</span>
        <h2>Signature Dishes</h2>
        <p>Handcrafted with traditional Georgian recipes passed down through generations</p>
      </div>
      <div className="menu-grid">
        {dishes.map((dish) => (
          <div key={dish.name} className="menu-card">
            <div className="menu-card-img">
              <img src={dish.image} alt={dish.name} loading="lazy" />
            </div>
            <div className="menu-card-body">
              <div className="menu-card-top">
                <h3>{dish.name}</h3>
                <span className="menu-price">{dish.price}</span>
              </div>
              <p>{dish.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
