import { useRouter } from 'next/router'
import Header from '../../components/Header'
import PaystackCheckout from '../../components/PaystackCheckout'
import { useCart } from '../../context/CartContext'

const PRODUCTS = {
  '1': { id: '1', name: 'Kente Ankara Dress', price: 180, image: '/images/dress1.jpg', description: 'Handmade kente dress from Accra.' },
  '2': { id: '2', name: 'Classic Tee', price: 60, image: '/images/tee1.jpg', description: 'Comfy cotton tee.' },
  '3': { id: '3', name: 'Street Jacket', price: 300, image: '/images/jacket1.jpg', description: 'Urban style jacket.' }
}

export default function ProductPage(){
  const router = useRouter()
  const { id } = router.query
  const product = PRODUCTS[id]
  const { add } = useCart()

  if(!product) return <div>Loading...</div>

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded" />
          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="mt-4">{product.description}</p>
            <p className="mt-4 font-semibold">GHS {product.price.toFixed(2)}</p>
            <div className="mt-6 flex space-x-3">
              <button onClick={() => add(product, 1)} className="px-4 py-2 bg-black text-white rounded">Add to cart</button>
              <PaystackCheckout product={product} />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
