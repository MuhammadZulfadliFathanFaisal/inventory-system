import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { name, stock, categoryId } = await req.json()
  const product = await prisma.product.create({
    data: { name, stock, categoryId },
  })
  return NextResponse.json(product)
}
