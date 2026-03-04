import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function CheckoutSuccessPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-24 text-center">
            <div className="flex flex-col items-center justify-center space-y-6 max-w-lg mx-auto">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h1 className="text-4xl font-bold">Order Confirmed!</h1>
                <p className="text-neutral-600 dark:text-neutral-300 text-lg">
                    Thank you for your purchase. We've sent a confirmation email with your order details.
                </p>
                <div className="pt-8 w-full">
                    <Link href="/">
                        <Button variant="rust" size="lg" className="w-full">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
