import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const category = await prisma.category.findUnique({ where: { id: params.id } })
  return NextResponse.json(category)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { name } = await req.json()
  const updated = await prisma.category.update({
    where: { id: params.id },
    data: { name },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.category.delete({ where: { id: params.id } })
  return NextResponse.json({ message: "Kategori berhasil dihapus" })
}
