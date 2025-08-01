"use client"
import Link from "next/link"
import { signOut } from "next-auth/react"

export default function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 bg-blue-700 text-white">
      <h1 className="text-lg font-bold">Inventory System</h1>
      <div className="space-x-4">
        <Link href="/dashboard/products">Produk</Link>
        <Link href="/dashboard/categories">Kategori</Link>
        <button onClick={() => signOut()} className="underline">
          Logout
        </button>
      </div>
    </div>
  )
}
