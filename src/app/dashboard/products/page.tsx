import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function ProductPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
  })

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Produk</h1>
        <Link href="/dashboard/products/create" className="bg-blue-500 text-white px-4 py-2 rounded">
          + Tambah
        </Link>
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nama</th>
            <th className="border p-2">Stok</th>
            <th className="border p-2">Kategori</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border p-2">{product.name}</td>
              <td className="border p-2">{product.stock}</td>
              <td className="border p-2">{product.category.name}</td>
              <td className="border p-2">
                <Link
                  href={`/dashboard/products/edit/${product.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>
                <form
  action={`/api/products/${product.id}`}
  method="POST"
  onSubmit={(e) => {
    if (!confirm("Yakin ingin hapus?")) e.preventDefault()
  }}
>
  <input type="hidden" name="_method" value="DELETE" />
  <button className="text-red-600 ml-4" type="submit">
    Hapus
  </button>
</form>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
