'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils'; // gunakan util cn dari shadcn

const menuItems = [
    { label: 'Warehouse', href: '/warehouses' },
    { label: 'Product', href: '/products' },
    { label: 'Stock', href: '/stocks' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 min-h-screen bg-gray-100 border-r">
            <div className="p-6 font-bold text-lg">Inventory</div>
            <nav className="px-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'block px-4 py-2 rounded-md hover:bg-gray-200 transition-all',
                            pathname === item.href && 'bg-gray-300 font-semibold'
                        )}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
