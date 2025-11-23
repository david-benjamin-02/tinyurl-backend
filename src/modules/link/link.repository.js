const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class LinkRepository {
  create(data) {
    return prisma.link.create({ data });
  }

  findAll() {
    return prisma.link.findMany({ orderBy: { createdAt: "desc" } });
  }

  findByCode(shortCode) {
    return prisma.link.findUnique({ where: { shortCode } });
  }

  delete(shortCode) {
    return prisma.link.delete({ where: { shortCode } });
  }

  incrementClick(shortCode) {
    return prisma.link.update({
      where: { shortCode },
      data: {
        totalClicks: { increment: 1 },
        lastClicked: new Date(),
      },
      select: {
        target: true
      }
    });
  }
}

module.exports = new LinkRepository();
