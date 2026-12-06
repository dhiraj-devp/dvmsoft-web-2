import { prisma } from "@/lib/db";

export async function dashboardStats() {
  const since7 = daysAgo(7);
  const since30 = daysAgo(30);

  const [views7, views30, leadsNew, leadsAll, media, recentLeads, topPages, daily] = await Promise.all([
    prisma.pageView.count({ where: { createdAt: { gte: since7 } } }),
    prisma.pageView.count({ where: { createdAt: { gte: since30 } } }),
    prisma.lead.count({ where: { status: "new" } }),
    prisma.lead.count(),
    prisma.mediaAsset.count(),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.pageView.groupBy({
      by: ["path"],
      _count: { path: true },
      where: { createdAt: { gte: since30 } },
      orderBy: { _count: { path: "desc" } },
      take: 8,
    }),
    prisma.$queryRaw<{ day: string; count: number }[]>`
      SELECT date(createdAt) as day, count(*) as count
      FROM PageView
      WHERE createdAt >= ${since7}
      GROUP BY date(createdAt)
      ORDER BY day ASC
    `,
  ]);

  return {
    views7,
    views30,
    leadsNew,
    leadsAll,
    media,
    recentLeads,
    topPages: topPages.map((row) => ({ path: row.path, count: row._count.path })),
    daily: daily.map((row) => ({ day: String(row.day), count: Number(row.count) })),
  };
}

function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}
