"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateCategory() {
  const [name, setName] = useState("")
  const router = useRouter()

  const handleSubmit = async () => {
    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
    router.push("/dashboard/categories")
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Tambah Kategori</h1>
      <input
        placeholder="Nama kategori"
        className="border p-2 w-full mb-4"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2">
        Simpan
      </button>
    </div>
  )
}
