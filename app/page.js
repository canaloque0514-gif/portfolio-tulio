'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function EcommercePlatform() {
  const [cart, setCart] = useState([])

  const products = [
    { id: 1, name: 'Produto Premium 1', price: 299.90, image: '🎮' },
    { id: 2, name: 'Produto Premium 2', price: 499.90, image: '💻' },
    { id: 3, name: 'Produto Premium 3', price: 199.90, image: '🎧' },
    { id: 4, name: 'Produto Premium 4', price: 399.90, image: '📱' },
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>🛍️ E-commerce Platform</h1>
        <div className={styles.cartIcon}>
          🛒 <span className={styles.badge}>{cart.length}</span>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.products}>
          <h2>Produtos</h2>
          <div className={styles.grid}>
            {products.map(product => (
              <div key={product.id} className={styles.card}>
                <div className={styles.productImage}>{product.image}</div>
                <h3>{product.name}</h3>
                <p className={styles.price}>R$ {product.price.toFixed(2)}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className={styles.btnAdd}
                >
                  Adicionar ao Carrinho
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside className={styles.cart}>
          <h2>Carrinho</h2>
          {cart.length === 0 ? (
            <p className={styles.empty}>Carrinho vazio</p>
          ) : (
            <>
              <div className={styles.cartItems}>
                {cart.map((item, index) => (
                  <div key={index} className={styles.cartItem}>
                    <span>{item.image} {item.name}</span>
                    <span>R$ {item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className={styles.btnRemove}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <div className={styles.total}>
                <strong>Total: R$ {total.toFixed(2)}</strong>
              </div>
              <button className={styles.btnCheckout}>
                Finalizar Compra com Stripe
              </button>
            </>
          )}
        </aside>
      </main>
    </div>
  )
}
