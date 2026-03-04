"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/Button"
import { useCartStore } from "@/lib/store"
import { useRouter } from "next/navigation"

const checkoutSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    firstName: z.string().min(2, { message: "First name is required" }),
    lastName: z.string().min(2, { message: "Last name is required" }),
    address: z.string().min(5, { message: "Address is required" }),
    city: z.string().min(2, { message: "City is required" }),
    postalCode: z.string().min(3, { message: "Postal code is required" }),
    cardNumber: z.string().min(16, { message: "Card number must be 16 digits" }).optional(), // Optional for now as dummy payment
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>

export function CheckoutForm() {
    const router = useRouter()
    const { clearCart } = useCartStore()
    const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
    })

    const onSubmit = (data: CheckoutFormValues) => {
        console.log(data)
        // Here we would process payment and create order
        clearCart()
        router.push("/checkout/success")
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Contact Information */}
            <div>
                <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                    <div>
                        <input
                            {...register("email")}
                            placeholder="Email"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>
                </div>
            </div>

            {/* Shipping Address */}
            <div>
                <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-1">
                        <input
                            {...register("firstName")}
                            placeholder="First Name"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div className="md:col-span-1">
                        <input
                            {...register("lastName")}
                            placeholder="Last Name"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
                    </div>
                    <div className="md:col-span-2">
                        <input
                            {...register("address")}
                            placeholder="Address"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
                    </div>
                    <div className="md:col-span-1">
                        <input
                            {...register("city")}
                            placeholder="City"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                    </div>
                    <div className="md:col-span-1">
                        <input
                            {...register("postalCode")}
                            placeholder="Postal Code"
                            className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-rust-500"
                        />
                        {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode.message}</p>}
                    </div>
                </div>
            </div>

            {/* Payment */}
            <div>
                <h2 className="text-xl font-bold mb-4">Payment</h2>
                <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-md text-sm text-neutral-500">
                    Secure Payment processed via dummy gateway. No card details required for demo.
                </div>
            </div>

            <Button type="submit" size="lg" variant="rust" className="w-full">
                Complete Order
            </Button>
        </form>
    )
}
