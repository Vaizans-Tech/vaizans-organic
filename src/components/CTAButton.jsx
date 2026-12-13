"use client";

import Link from "next/link";

export default function CTAButton({ text, href }) {
    return (
        <Link
            href={href}
            className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium"
        >
            {text}
        </Link>
    );
}
