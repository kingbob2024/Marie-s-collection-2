import { useCart } from '../context/CartContext'

export default function CartDrawer(){ 
  const { items, remove, total } = useCart()
  return (
    <aside className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg p-4">
      <h3 className="font-bold text-lg mb-4">Your Cart</h3>
      {items.length === 0 ? <p className="text-sm">Your cart is empty.</p> : (
        <div>
          <ul>
            {items.map(it => (
              <li key={it.id} className="flex justify-between mb-3">
                <div>
                  <div className="font-semibold">{it.name}</div>
                  <div className="text-sm">GHS {it.price.toFixed(2)} x {it.qty}</div>
                </div>
                <div>
                  <button onClick={() => remove(it.id)} className="text-red-500 text-sm">Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 font-semibold">Total: GHS {total.toFixed(2)}</div>
        </div>
      )}
    </aside>
  )
}
