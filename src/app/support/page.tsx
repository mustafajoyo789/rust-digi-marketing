export default function SupportPage() {
    return (
        <div className="container mx-auto px-4 py-24 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8 text-center">How can we help?</h1>

            <div className="space-y-6">
                <details className="group bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl open:ring-1 open:ring-rust-500/20">
                    <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-lg">
                        What is the warranty period?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        All RUST timepieces come with a comprehensive 2-year warranty covering manufacturing defects.
                        Members of our Elite Club get an extended lifetime warranty on the movement and case.
                    </p>
                </details>

                <details className="group bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl open:ring-1 open:ring-rust-500/20">
                    <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-lg">
                        Is it compatible with iOS and Android?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        Yes, the RUST companion app is available on both the App Store and Google Play Store.
                        Full functionality is supported on both platforms.
                    </p>
                </details>

                <details className="group bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl open:ring-1 open:ring-rust-500/20">
                    <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-lg">
                        How do I maximize battery life?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        Use the &apos;Explorer Mode&apos; to disable non-essential sensors when on long treks.
                        Turn off &apos;Always-on Display&apos; to extend battery life by up to 40%.
                    </p>
                </details>
            </div>

            <div className="mt-16 text-center">
                <p className="text-neutral-500 mb-4">Still need help?</p>
                <a href="mailto:support@rust-watch.com" className="text-rust-500 font-bold underline decoration-rust-500/30 hover:decoration-rust-500 underline-offset-4">
                    Contact Support Team
                </a>
            </div>
        </div>
    )
}
