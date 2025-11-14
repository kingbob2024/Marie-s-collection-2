import Header from '../components/Header'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'

const PRODUCTS = [
  { id: '1', name: 'Kente Ankara Dress', price: 180, image: '/images/dress1.jpg' },
  { id: '2', name: 'Classic Tee', price: 60, image: '/images/tee1.jpg' },
  { id: '3', name: 'Street Jacket', price: 300, image: '/images/jacket1.jpg' }
]

export default function Shop(){
  return (
    <>
      <Header />
      <Hero title="Shop our collection" subtitle="Local Ghanaian clothing made with care." ctaText="Shop Now" ctaHref="#products" />
      <main className="container mx-auto px-4 py-10" id="products">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
    </>
  )
}
