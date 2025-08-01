"use client"
import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"

export default function EditCategory() {
  const router = useRouter()
  const { id } = useParams()
  const [name, setName] = useState("")

  useEffect(() => {
    fetch(`/api/categories/${id}`)
      .then((res) => res.json())
      .then((data) => setName(data.name))
  }, [id])

  const handleUpdate = async () => {
    await fetch(`/api/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
    router.push("/dashboard/categories")
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Kategori</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full mb-4"
      />
      <button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2">
        Simpan Perubahan
      </button>
    </div>
  )
}
