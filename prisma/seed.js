require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories
  const electronics = await prisma.category.create({
    data: {
      name: "Electronics",
      slug: "electronics",
      image:
        "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Electronics_1x._SY304_CB432774322_.jpg",
    },
  });

  const fashion = await prisma.category.create({
    data: {
      name: "Fashion",
      slug: "fashion",
      image:
        "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Fashion_1x._SY304_CB432774322_.jpg",
    },
  });

  const home = await prisma.category.create({
    data: {
      name: "Home & Kitchen",
      slug: "home-kitchen",
      image:
        "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Home_1x._SY304_CB432774322_.jpg",
    },
  });

  const beauty = await prisma.category.create({
    data: {
      name: "Beauty & Personal Care",
      slug: "beauty",
      image:
        "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Beauty_1x._SY304_CB432774322_.jpg",
    },
  });

  // Create Products
  await prisma.product.createMany({
    data: [
      {
        name: "Apple Watch Series 9",
        slug: "apple-watch-9",
        description: "The most powerful Apple Watch yet.",
        price: 399.0,
        image:
          "https://m.media-amazon.com/images/I/71YdE55G70L._AC_SL1500_.jpg",
        stock: 50,
        rating: 4.8,
        numReviews: 1200,
        categoryId: electronics.id,
        isFeatured: true,
      },
      {
        name: "Sony WH-1000XM5",
        slug: "sony-wh-1000xm5",
        description: "Industry leading noise canceling headphones.",
        price: 348.0,
        image:
          "https://m.media-amazon.com/images/I/51aXvjzcKLL._AC_SL1200_.jpg",
        stock: 30,
        rating: 4.7,
        numReviews: 850,
        categoryId: electronics.id,
        isFeatured: true,
      },
      {
        name: "Instant Pot Duo Plus",
        slug: "instant-pot-duo",
        description: "9-in-1 Electric Pressure Cooker.",
        price: 129.95,
        image:
          "https://m.media-amazon.com/images/I/71m64vXy3aL._AC_SL1500_.jpg",
        stock: 100,
        rating: 4.6,
        numReviews: 5400,
        categoryId: home.id,
        isFeatured: true,
      },
      {
        name: "Levis Men's 511 Slim Fit Jeans",
        slug: "levis-511",
        description: "The classic slim fit jean.",
        price: 59.5,
        image: "https://m.media-amazon.com/images/I/61I-65m9S+L._AC_UX679_.jpg",
        stock: 200,
        rating: 4.4,
        numReviews: 12000,
        categoryId: fashion.id,
      },
    ],
  });

  console.log("Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
