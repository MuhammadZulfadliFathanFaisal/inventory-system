import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function CategoryPage() {
  const categories = await prisma.category.findMany()

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Kategori</h1>
        <Link href="/dashboard/categories/create" className="bg-blue-500 text-white px-4 py-2 rounded">
          + Tambah
        </Link>
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nama</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td className="border p-2">{cat.name}</td>
              <td className="border p-2">
                <Link href={`/dashboard/categories/edit/${cat.id}`} className="text-blue-600">
                  Edit
                </Link>
                <button
  onClick={async () => {
    if (confirm("Yakin hapus kategori ini?")) {
      await fetch(`/api/categories/${cat.id}`, { method: "DELETE" })
      window.location.reload()
    }
  }}
  className="text-red-600 ml-4"
>
  Hapus
</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
