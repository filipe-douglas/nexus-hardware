import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OffersPage } from './pages/OffersPage'
import { WishlistPage } from './pages/WishlistPage'
import { PCBuilderPage } from './pages/PCBuilderPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { useCart } from './hooks/useCart'
import { useWishlist } from './hooks/useWishlist'

function App() {
  const { items, addItem, removeItem, updateQuantity, clearCart, total, count } = useCart()
  const { wishlist, toggle, isWishlisted } = useWishlist()

  return (
    <Layout
      cartItems={items}
      cartCount={count}
      cartTotal={total}
      wishlistCount={wishlist.length}
      onUpdateCartQuantity={updateQuantity}
      onRemoveFromCart={removeItem}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onAddToCart={addItem}
              onToggleWishlist={toggle}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/catalogo"
          element={
            <CatalogPage
              onAddToCart={addItem}
              onToggleWishlist={toggle}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/produto/:id"
          element={
            <ProductDetailPage
              onAddToCart={addItem}
              onToggleWishlist={toggle}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/ofertas"
          element={
            <OffersPage
              onAddToCart={addItem}
              onToggleWishlist={toggle}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlist={wishlist}
              onAddToCart={addItem}
              onToggleWishlist={toggle}
            />
          }
        />
        <Route
          path="/montador"
          element={<PCBuilderPage onAddToCart={addItem} />}
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage items={items} total={total} onClearCart={clearCart} />
          }
        />
        {/* Catch-all */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

export default App
