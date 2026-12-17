import { EntityManager } from "typeorm";

import { UserLeaderboard } from "./entity/UserLeaderboard.entity";
import { getLeaderboardPeriods } from "../../shared/utils/leaderboard-period";
import { LeaderboardType } from "./leaderboard.dto";

export const updateLeaderboardScore = async (
  userId: string,
  manager: EntityManager,
) => {
  const repo = manager.getRepository(UserLeaderboard);

  const { weeklyPeriod, monthlyPeriod, yearlyPeriod } = getLeaderboardPeriods();

  let leaderboard = await repo.findOne({
    where: {
      user: { id: userId },
    },
  });

  if (!leaderboard) {
    leaderboard = repo.create({
      user: { id: userId },
      weeklyScore: 0,
      weeklyPeriod,
      monthlyScore: 0,
      monthlyPeriod,
      yearlyScore: 0,
      yearlyPeriod,
    });
  }

  // اگر هفته تغییر کرده، امتیاز هفتگی صفر شود
  if (leaderboard.weeklyPeriod !== weeklyPeriod) {
    leaderboard.weeklyScore = 0;
    leaderboard.weeklyPeriod = weeklyPeriod;
  }

  // اگر ماه تغییر کرده، امتیاز ماهانه صفر شود
  if (leaderboard.monthlyPeriod !== monthlyPeriod) {
    leaderboard.monthlyScore = 0;
    leaderboard.monthlyPeriod = monthlyPeriod;
  }

  // اگر سال تغییر کرده، امتیاز سالانه صفر شود
  if (leaderboard.yearlyPeriod !== yearlyPeriod) {
    leaderboard.yearlyScore = 0;
    leaderboard.yearlyPeriod = yearlyPeriod;
  }

  leaderboard.weeklyScore += 1;
  leaderboard.monthlyScore += 1;
  leaderboard.yearlyScore += 1;

  await repo.save(leaderboard);
};

export const getLeaderboard = async (
  type: LeaderboardType,
  manager: EntityManager,
  page: number = 1, // شماره صفحه (پیش‌فرض ۱)
  limit?: number,   // تعداد در هر صفحه (اختیاری)
) => {
  const repo = manager.getRepository(UserLeaderboard);
  const periods = getLeaderboardPeriods();

  const config: Record<
    LeaderboardType,
    {
      score: "weeklyScore" | "monthlyScore" | "yearlyScore";
      periodColumn: "weeklyPeriod" | "monthlyPeriod" | "yearlyPeriod";
      period: string;
    }
  > = {
    [LeaderboardType.WEEKLY]: {
      score: "weeklyScore",
      periodColumn: "weeklyPeriod",
      period: periods.weeklyPeriod,
    },
    [LeaderboardType.MONTHLY]: {
      score: "monthlyScore",
      periodColumn: "monthlyPeriod",
      period: periods.monthlyPeriod,
    },
    [LeaderboardType.YEARLY]: {
      score: "yearlyScore",
      periodColumn: "yearlyPeriod",
      period: periods.yearlyPeriod,
    },
  };

  const selected = config[type];

  // تعیین تعداد آیتم‌ها و مقدار Skip بر اساس صفحه اول یا صفحات بعدی
  const itemsPerPage = limit ?? (page === 1 ? 20 : 9);
  
  let skip = 0;
  if (page > 1) {
    // صفحه اول ۲۰ تا گرفته شده، پس برای صفحه ۲ به بعد باید ۲۰ تا از ابتدا رد بشه
    // و بعد از اون هر صفحه ۹ تا ۹ تا جلو بره
    skip = 20 + (page - 2) * 9;
  }

  const users = await repo
    .createQueryBuilder("leaderboard")
    .leftJoinAndSelect("leaderboard.user", "user")
    .leftJoinAndSelect("user.profile", "profile")
    .where(`leaderboard.${selected.score} > 0`)
    .andWhere(`leaderboard.${selected.periodColumn} = :period`, {
      period: selected.period,
    })
    .orderBy(`leaderboard.${selected.score}`, "DESC")
    .addOrderBy("leaderboard.updated_at", "ASC")
    .skip(skip)   // رد کردن تعداد مشخص‌شده
    .take(itemsPerPage) // تعداد رکوردها در این درخواست
    .select([
      "leaderboard.id",
      `leaderboard.${selected.score}`,
      "leaderboard.updated_at",
      "user.id",
      "user.username",
      "profile.avatar_url",
      "profile.display_name",
      "profile.github_url",
      "profile.portolio_url",
    ])
    .getMany();

  return users.map((item) => ({
    userId: item.user.id,
    username: item.user.username,
    avatar: item.user.profile?.avatar_url ?? null,
    displayName: item.user.profile?.display_name ?? null,
    githubUrl: item.user.profile?.github_url ?? null,
    portfolioUrl: item.user.profile?.portolio_url ?? null,
    score: item[selected.score],
  }));
};




