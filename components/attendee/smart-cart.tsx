'use client'

import { useState } from 'react'
import { useOSState } from '@/hooks/useOSState'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { getTicketPrice, calculateTotal, calculateTax, formatCurrency } from '@/lib/calculations'
import { ticketTiers } from '@/lib/mock-data'

interface SmartCartProps {
  onPurchase: () => void
  onBack: () => void
}

export function SmartCart({ onPurchase, onBack }: SmartCartProps) {
  const { cart, setCart } = useOSState()
  const [quantity, setQuantity] = useState(cart?.quantity || 1)

  if (!cart) {
    return (
      <motion.div
        className="text-center py-12 glassmorphism border border-accent/20 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">No items in cart</p>
      </motion.div>
    )
  }

  const tierData = ticketTiers.find((t) => t.id === cart.tier)
  const price = getTicketPrice(cart.tier as 'explorer' | 'developer' | 'executive')
  const subtotal = price * quantity
  const tax = calculateTax(subtotal)
  const total = calculateTotal(subtotal)

  const handleQuantityChange = (delta: number) => {
    const newQty = Math.max(1, Math.min(10, quantity + delta))
    setQuantity(newQty)
    setCart({ ...cart, quantity: newQty })
  }

  const handlePurchase = () => {
    // Update cart with final quantity
    setCart({ ...cart, quantity })
    onPurchase()
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Order Summary */}
      <div className="md:col-span-2 space-y-4">
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-2xl font-bold text-foreground">Order Summary</h3>

          {/* Cart Item */}
          <div className="bg-card/50 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-foreground text-lg">{tierData?.name} Pass</h4>
                <p className="text-sm text-muted-foreground">${price} per ticket</p>
              </div>
              <span className="text-xl font-bold text-accent">${formatCurrency(price)}</span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Quantity:</span>
              <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                <Button
                  onClick={() => handleQuantityChange(-1)}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <Button
                  onClick={() => handleQuantityChange(1)}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="pt-4 border-t border-accent/20">
            <p className="text-sm font-semibold text-foreground mb-3">What's Included:</p>
            <ul className="space-y-2">
              {tierData?.features.slice(0, 3).map((feature) => (
                <li key={feature} className="text-sm text-foreground/80 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Price Breakdown & Checkout */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4 h-fit sticky top-32"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h4 className="font-bold text-foreground">Pricing Breakdown</h4>

        {/* Line Items */}
        <div className="space-y-3 py-4 border-t border-b border-accent/20">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal ({quantity} ticket{quantity > 1 ? 's' : ''})</span>
            <span className="text-foreground">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax (10%)</span>
            <span className="text-foreground">{formatCurrency(tax)}</span>
          </div>
        </div>

        {/* Total */}
        <motion.div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="font-bold text-foreground">Total</span>
            <span className="text-2xl font-bold text-accent text-glow">{formatCurrency(total)}</span>
          </div>
          <p className="text-xs text-muted-foreground">Instant digital delivery</p>
        </motion.div>

        {/* CTA Buttons */}
        <div className="space-y-3 pt-4">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button onClick={handlePurchase} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              Complete Purchase
            </Button>
          </motion.div>
          <Button onClick={onBack} variant="outline" className="w-full">
            Continue Shopping
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground pt-2">
          Secure payment processed instantly
        </p>
      </motion.div>
    </motion.div>
  )
}
