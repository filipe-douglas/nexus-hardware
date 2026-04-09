import { useState, useCallback } from 'react'

export function useWishlist() {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggle = useCallback((productId: number) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  )

  return { wishlist, toggle, isWishlisted, count: wishlist.length }
}
