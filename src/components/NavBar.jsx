"use client";
import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
    { name: "Product", href: "#product" },
    { name: "Features", href: "#features" },
    { name: "Marketplace", href: "#marketplace" },
    { name: "Company", href: "#company" }
];

export default function NavBar() {
    const [obileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-gray-900/10 backdrop:blur border-b border-white/10">
            <nav
                aria-label="Global"
                className="mx-auto flex max-w-7x1 items-center justify-between p-6 lg:px-8"></nav>
        </header>
    );
}
