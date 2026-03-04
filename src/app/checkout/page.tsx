"use client"

import { CheckoutForm } from "@/components/checkout/CheckoutForm"
import { useCartStore } from "@/lib/store"
import { ShoppingBag } from "lucide-react"

export default function CheckoutPage() {
    const { items } = useCartStore()
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Form Section */}
                <div className="lg:col-span-2">
                    <CheckoutForm />
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl space-y-6 sticky top-24">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <ShoppingBag className="h-5 w-5 text-rust-500" />
                            Order Summary
                        </h2>

                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                            {items.map((item) => (
                                <div key={`${item.id}-${item.color}`} className="flex gap-4 text-sm">
                                    <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-800 rounded-md overflow-hidden relative">
                                        {item.image && (<div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold">{item.name}</p>
                                        <p className="text-neutral-500 capitalize">Color: {item.color}</p>
                                        <div className="flex justify-between mt-1">
                                            <span>Qty: {item.quantity}</span>
                                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-neutral-500">Subtotal</span>
                                <span className="font-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-neutral-500">Shipping</span>
                                <span className="text-green-500 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold pt-4 border-t border-neutral-200 dark:border-neutral-800">
                                <span>Total</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
