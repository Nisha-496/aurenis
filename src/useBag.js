import { useEffect, useState } from 'react'
import { findProduct } from './data/products'

const KEY = 'aurenis-bag'

// Read the saved bag, ignoring anything broken or no longer sold.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter((item) => findProduct(item.id) && item.quantity > 0) : []
  } catch {
    return []
  }
}

const same = (a, b) => a.id === b.id && a.colour === b.colour && a.size === b.size

// The shopping bag lives in the browser only (localStorage). There is no server.
export function useBag() {
  const [items, setItems] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const add = (choice) =>
    setItems((current) =>
      current.some((item) => same(item, choice))
        ? current.map((item) => (same(item, choice) ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { ...choice, quantity: 1 }],
    )

  // A quantity of 0 removes the line.
  const setQuantity = (target, quantity) =>
    setItems((current) =>
      current
        .map((item) => (same(item, target) ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    )

  const count = items.reduce((total, item) => total + item.quantity, 0)

  return { items, count, add, setQuantity }
}
