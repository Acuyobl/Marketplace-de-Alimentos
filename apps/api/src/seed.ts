import { prisma } from "./lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
  console.log("Seeding database...")

  const passwordHash = await bcrypt.hash("123456", 10)

  const admin = await prisma.user.upsert({
    where: { email: "admin@marketplace.com" },
    update: {},
    create: { email: "admin@marketplace.com", passwordHash, name: "Admin", role: "admin" },
  })

  const proveedor = await prisma.user.upsert({
    where: { email: "proveedor@test.com" },
    update: {},
    create: { email: "proveedor@test.com", passwordHash, name: "Distribuidora San José", role: "proveedor" },
  })

  await prisma.supplier.upsert({
    where: { userId: proveedor.id },
    update: {},
    create: { userId: proveedor.id, isVerified: true },
  })

  const cliente = await prisma.user.upsert({
    where: { email: "cliente@test.com" },
    update: {},
    create: { email: "cliente@test.com", passwordHash, name: "Carlos Mora", role: "cliente" },
  })

  const granos = await prisma.category.upsert({
    where: { slug: "granos-basicos" },
    update: {},
    create: {
      name: "Granos Básicos",
      slug: "granos-basicos",
      description: "Arroz, frijoles, maíz, lentejas y más",
      sortOrder: 1,
    },
  })

  const carnes = await prisma.category.upsert({
    where: { slug: "carnes" },
    update: {},
    create: {
      name: "Carnes",
      slug: "carnes",
      description: "Res, cerdo, pollo, pescado",
      sortOrder: 2,
    },
  })

  const frutas = await prisma.category.upsert({
    where: { slug: "frutas-verduras" },
    update: {},
    create: {
      name: "Frutas y Verduras",
      slug: "frutas-verduras",
      description: "Frutas y verduras frescas",
      sortOrder: 3,
    },
  })

  const lacteos = await prisma.category.upsert({
    where: { slug: "lacteos" },
    update: {},
    create: {
      name: "Lácteos y Huevos",
      slug: "lacteos",
      description: "Leche, queso, huevos, mantequilla",
      sortOrder: 4,
    },
  })

  const supplier = await prisma.supplier.findUnique({ where: { userId: proveedor.id } })

  if (supplier) {
    const products = [
      { name: "Arroz Sabanero 50kg", slug: "arroz-sabanero-50kg", categoryId: granos.id, price: 35000, unitType: "saco", stock: 20 },
      { name: "Frijol Negro 25kg", slug: "frijol-negro-25kg", categoryId: granos.id, price: 22000, unitType: "saco", stock: 15 },
      { name: "Lenteja 20kg", slug: "lenteja-20kg", categoryId: granos.id, price: 18000, unitType: "saco", stock: 10 },
      { name: "Pechuga de Pollo x kg", slug: "pechuga-pollo-kg", categoryId: carnes.id, price: 3200, unitType: "kilogramo", stock: 50 },
      { name: "Carne de Res Molida x kg", slug: "carne-res-molida-kg", categoryId: carnes.id, price: 4500, unitType: "kilogramo", stock: 30 },
      { name: "Banano x caja", slug: "banano-caja", categoryId: frutas.id, price: 8500, unitType: "caja", stock: 25 },
      { name: "Tomate x caja", slug: "tomate-caja", categoryId: frutas.id, price: 9500, unitType: "caja", stock: 20 },
      { name: "Huevos x 30 unidades", slug: "huevos-30unid", categoryId: lacteos.id, price: 3200, unitType: "paquete", stock: 40 },
      { name: "Leche Entera x 12L", slug: "leche-entera-12l", categoryId: lacteos.id, price: 8400, unitType: "caja", stock: 15 },
    ]

    for (const product of products) {
      await prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: { ...product, supplierId: supplier.id },
      })
    }
  }

  console.log("Seed completo!")
  console.log("---")
  console.log("Admin:     admin@marketplace.com / 123456")
  console.log("Proveedor: proveedor@test.com / 123456")
  console.log("Cliente:   cliente@test.com / 123456")
  console.log("---")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
