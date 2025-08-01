"use client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"

type Category = { id: string; name: string }

export default function EditProduct() {
  const router = useRouter()
  const { id } = useParams()
  const [name, setName] = useState("")
  const [stock, setStock] = useState(0)
  const [categoryId, setCategoryId] = useState("")
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name)
        setStock(data.stock)
        setCategoryId(data.categoryId)
      })

    fetch("/api/categories")
      .then((res) => res.json())
      .then(setCategories)
  }, [id])

  const handleUpdate = async () => {
    await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, stock, categoryId }),
    })
    router.push("/dashboard/products")
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Produk</h1>
      <input
        className="border p-2 w-full mb-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        className="border p-2 w-full mb-2"
        value={stock}
        onChange={(e) => setStock(parseInt(e.target.value))}
      />
      <select
        className="border p-2 w-full mb-4"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      <button className="bg-blue-600 text-white px-4 py-2" onClick={handleUpdate}>
        Simpan Perubahan
      </button>
    </div>
  )
}
