import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = await hash("password123", 10);

  // Buat 10 User
  const userIds: number[] = [];
  for (let i = 1; i <= 100000; i++) {
    const user = await prisma.user.create({
      data: {
        name: `Test ${i}`,
        email: `test${i}@example.com`,
        username: `test${i}`,
        password,
        avatar: `https://via.placeholder.com/150?text=Test+${i}`,
      },
    });
    userIds.push(user.id);
  }

  // Buat 10 Kategori
  const categoryIds: number[] = [];
  for (let i = 1; i <= 1000000; i++) {
    const category = await prisma.category.create({
      data: {
        categoryName: `Kategori test ${i}`,
        categorySlug: `kategori-test-${i}`,
      },
    });
    categoryIds.push(category.id);
  }

  // Buat 500 Post
  const postIds: number[] = [];
  for (let i = 1; i <= 500; i++) {
    const post = await prisma.post.create({
      data: {
        postTitle: `Judul Postingan test ${i}`,
        postSlug: `judul-postingan-test-${i}`,
        postContent: `Ini adalah konten dari postingan nomor test ${i}.`,
        postImage: `https://via.placeholder.com/600x400?text=Posttest+${i}`,
        postStatus: true,
        postVisibility: true,
        postCommentStatus: true,
        postCounter: i,
        authorId: userIds[i % userIds.length], // pilih user bergantian
        categoryId: categoryIds[i % categoryIds.length], // pilih kategori bergantian
      },
    });
    postIds.push(post.id);
  }

  // Buat 480 Komentar
  for (let i = 1; i <= 500; i++) {
    await prisma.comment.create({
      data: {
        content: `Ini adalah komentar ke1-${i}`,
        postId: postIds[i % postIds.length], // acak post
        userId: userIds[i % userIds.length], // acak user
      },
    });
  }

  console.log("✅ Seeding 1000 data selesai!");
}

main()
  .catch((e) => {
    console.error("❌ Error saat seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
