export default function TechnologyPage() {
    return (
        <div className="container mx-auto px-4 py-24">
            <h1 className="text-4xl font-bold mb-8">Technology Deep Dive</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-12">
                Comparing the RUST Series against industry standards.
            </p>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-neutral-200 dark:border-neutral-800">
                            <th className="py-4 px-6 font-bold">Feature</th>
                            <th className="py-4 px-6 font-bold text-rust-500">RUST Elite</th>
                            <th className="py-4 px-6 font-bold text-neutral-400">Competitor A</th>
                            <th className="py-4 px-6 font-bold text-neutral-400">Competitor B</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                        <tr>
                            <td className="py-4 px-6 font-medium">Case Material</td>
                            <td className="py-4 px-6 font-bold">Titanium Grade 5</td>
                            <td className="py-4 px-6 text-neutral-500">Aluminum</td>
                            <td className="py-4 px-6 text-neutral-500">Stainless Steel</td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium">Battery Life</td>
                            <td className="py-4 px-6 font-bold">14 Days</td>
                            <td className="py-4 px-6 text-neutral-500">18 Hours</td>
                            <td className="py-4 px-6 text-neutral-500">36 Hours</td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium">Water Resistance</td>
                            <td className="py-4 px-6 font-bold">10 ATM</td>
                            <td className="py-4 px-6 text-neutral-500">5 ATM</td>
                            <td className="py-4 px-6 text-neutral-500">5 ATM</td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium">Screen</td>
                            <td className="py-4 px-6 font-bold">Sapphire Crystal</td>
                            <td className="py-4 px-6 text-neutral-500">Gorilla Glass</td>
                            <td className="py-4 px-6 text-neutral-500">Samantha Glass</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
