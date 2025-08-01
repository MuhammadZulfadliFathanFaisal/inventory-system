"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

type Category = {
  id: string
  name: string
}

export default function CreateProduct() {
  const [name, setName] = useState("")
  const [stock, setStock] = useState(0)
  const [categoryId, setCategoryId] = useState("")
const [categories, setCategories] = useState<Category[]>([])
  const router = useRouter()

  useEffect(() => {
    fetch("/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
  }, [])

  const handleSubmit = async () => {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, stock, categoryId }),
    })
    router.push("/dashboard/products")
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Tambah Produk</h1>
      <input
        placeholder="Nama produk"
        className="border p-2 w-full mb-2"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Stok"
        className="border p-2 w-full mb-2"
        onChange={(e) => setStock(parseInt(e.target.value))}
      />
      <select
        className="border p-2 w-full mb-4"
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">-- Pilih Kategori --</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
      <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2">
        Simpan
      </button>
    </div>
  )
}
