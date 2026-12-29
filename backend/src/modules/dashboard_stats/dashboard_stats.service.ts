import { AppDataSource } from "../../databases/data-source";
import { Transaction } from "../transaction/entity/payment.entity";
import { TransactionStatus } from "../transaction/payment.dto";
import { StudyDeskProject } from "../study_desk/entity/study_desk_projects.entity";
import { StudyDeskConference } from "../study_desk/entity/study_desk_conference.entity";
import { SupportConversation } from "../support/entity/support_conversations.entity";
import { User } from "../users/entities/users.entity";
import { StudyDeskUser } from "../study_desk/entity/study_desk_user.entity";
import { UserBan } from "../bans/entity/user_ban.entity";
import { MoreThanOrEqual } from "typeorm";
import { adminRepository, mentorRepository } from "../admin/admin.repository";
import { Path } from "../path/entity/path.entity";
import { Course } from "../courses/entity/courses.entity";
import { Notification } from "../notification/entity/notifications.entity";
import { Role } from "../roles/entity/role.entity";
import { Admins } from "../admin/entity/admin.entity";
import { UserMentors } from "../admin/entity/user.admin.entity";

export const getPendingTransactionsCountService = async (): Promise<number> => {
  return await AppDataSource.getRepository(Transaction).count({
    where: { status_transactin: TransactionStatus.PENDING },
  });
};

export const getUnscoredProjectsCountService = async (): Promise<number> => {
  const projects = await AppDataSource.getRepository(StudyDeskProject).find({ relations: { reviews: true } });
  let count = 0;
  for (const p of projects) {
    if (!p.reviews || p.reviews.length === 0) count++;
    else if (!p.reviews.some((r) => r.rating !== null && r.rating !== undefined)) count++;
  }
  return count;
};

export const getUnscoredConferencesCountService = async (): Promise<number> => {
  const conferences = await AppDataSource.getRepository(StudyDeskConference).find({ relations: { reviews: true } });
  let count = 0;
  for (const c of conferences) {
    if (!c.reviews || c.reviews.length === 0) count++;
    else if (!c.reviews.some((r) => r.rating !== null && r.rating !== undefined)) count++;
  }
  return count;
};

export const getUnansweredSupportCountService = async (): Promise<number> => {
  return await AppDataSource.getRepository(SupportConversation)
    .createQueryBuilder("conversation")
    .where("conversation.lastMessageId IS NOT NULL")
    .andWhere(`
      EXISTS (
        SELECT 1 FROM support_messages message
        WHERE message.conversation_id = conversation.id
        AND message.sender_type = 'user'
        AND message.created_at > COALESCE(conversation.support_last_read_at, '1970-01-01 00:00:00')
      )
    `)
    .getCount();
};

export const getTotalUsersStatsService = async () => {
  const userRepo = AppDataSource.getRepository(User);
  const totalUsers = await userRepo.count();
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const newUsersThisWeek = await userRepo.count({ where: { created_at: MoreThanOrEqual(oneWeekAgo) } });
  return { totalUsers, newUsersThisWeek };
};

export const getSoldStepsThisMonthService = async () => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const studyDeskUsers = await AppDataSource.getRepository(StudyDeskUser).find({
    where: { created_at: MoreThanOrEqual(startOfMonth) },
  });

  let greenSoldThisMonth = 0;
  let purpleSoldThisMonth = 0;
  for (const item of studyDeskUsers) {
    if (item.step_blance_green > 0) greenSoldThisMonth += item.step_blance_green;
    if (item.step_blance_purple > 0) purpleSoldThisMonth += item.step_blance_purple;
  }
  return { greenSoldThisMonth, purpleSoldThisMonth, totalSoldThisMonth: greenSoldThisMonth + purpleSoldThisMonth };
};

export const getBannedUsersDetailsService = async () => {
  const bannedRecords = await AppDataSource.getRepository(UserBan).find({
    relations: { user: { profile: true } },
    order: { created_at: "DESC" },
  });
  return bannedRecords.map((ban) => ({
    banId: ban.id,
    banMessage: ban.message,
    bannedAt: ban.created_at,
    adminId: ban.adminId,
    user: {
      id: ban.user?.id,
      username: ban.user?.username,
      phone: ban.user?.phone,
      status: ban.user?.status,
      role: ban.user?.role,
      level: ban.user?.level,
      profile: ban.user?.profile || null,
      created_at: ban.user?.created_at,
    },
  }));
};

export const getDailyRevenueLast30DaysService = async () => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const transactions = await AppDataSource.getRepository(Transaction).find({
    where: { status_transactin: TransactionStatus.APPROVED, created_at: MoreThanOrEqual(thirtyDaysAgo) },
    order: { created_at: "ASC" },
  });

  const dailyMap: Record<string, number> = {};
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    dailyMap[d.toISOString().split("T")[0]] = 0;
  }
  for (const tx of transactions) {
    if (tx.created_at) {
      const dateStr = new Date(tx.created_at).toISOString().split("T")[0];
      if (dailyMap[dateStr] !== undefined) dailyMap[dateStr] += Number(tx.payment_blance || 0);
    }
  }
  return Object.entries(dailyMap).map(([date, revenue]) => ({ date, revenue }));
};

export const getDailyRegistrationsLast30DaysService = async () => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const users = await AppDataSource.getRepository(User).find({
    where: { created_at: MoreThanOrEqual(thirtyDaysAgo) },
    order: { created_at: "ASC" },
  });

  const dailyMap: Record<string, number> = {};
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    dailyMap[d.toISOString().split("T")[0]] = 0;
  }
  for (const u of users) {
    if (u.created_at) {
      const dateStr = new Date(u.created_at).toISOString().split("T")[0];
      if (dailyMap[dateStr] !== undefined) dailyMap[dateStr] += 1;
    }
  }
  return Object.entries(dailyMap).map(([date, count]) => ({ date, count }));
};

export const getLatestTransactionsService = async () => {
  const transactions = await AppDataSource.getRepository(Transaction).find({
    relations: { user: { profile: true } },
    order: { created_at: "DESC" },
    take: 10,
  });
  return transactions.map((tx) => ({
    id: tx.id,
    amount: tx.payment_blance,
    stepType: tx.type,
    stepBlancsCount: tx.step_blancs,
    status: tx.status_transactin,
    createdAt: tx.created_at,
    user: { id: tx.user?.id, username: tx.user?.username, phone: tx.user?.phone },
    reviewLink: `/api/transaction/get_all_transaction`,
  }));
};

export const getLatestRegistrationsService = async () => {
  const users = await AppDataSource.getRepository(User).find({
    order: { created_at: "DESC" },
    take: 10,
  });
  return users.map((u) => ({ id: u.id, username: u.username, phone: u.phone, registeredAt: u.created_at }));
};

export const getLatestBansService = async () => {
  const bans = await AppDataSource.getRepository(UserBan).find({
    relations: { user: { profile: true } },
    order: { created_at: "DESC" },
    take: 10,
  });

  const result = [];
  for (const ban of bans) {
    let adminName = "سیستم";
    if (ban.adminId) {
      const adminObj = await adminRepository.findOneBy({ id: ban.adminId }) ||
                       await mentorRepository.findOneBy({ id: ban.adminId });
      if (adminObj) adminName = adminObj.username || adminObj.phone || String(ban.adminId);
    }
    result.push({
      banId: ban.id,
      reason: ban.message,
      bannedAt: ban.created_at,
      bannedBy: adminName,
      user: { id: ban.user?.id, username: ban.user?.username, phone: ban.user?.phone },
    });
  }
  return result;
};

export const getLatestSubmissionsService = async () => {
  const [projects, conferences] = await Promise.all([
    AppDataSource.getRepository(StudyDeskProject).find({
      relations: { studyDeskUser: { user: true }, reviews: true },
      order: { created_at: "DESC" },
      take: 5,
    }),
    AppDataSource.getRepository(StudyDeskConference).find({
      relations: { studyDeskUser: { user: true }, reviews: true },
      order: { created_at: "DESC" },
      take: 5,
    }),
  ]);

  const formattedProjects = projects.map((p) => ({
    type: "project" as const,
    id: p.id,
    url: p.url,
    createdAt: p.created_at,
    user: { id: p.studyDeskUser?.user?.id, username: p.studyDeskUser?.user?.username },
    reviews: p.reviews,
  }));

  const formattedConferences = conferences.map((c) => ({
    type: "conference" as const,
    id: c.id,
    url: c.url,
    createdAt: c.created_at,
    user: { id: c.studyDeskUser?.user?.id, username: c.studyDeskUser?.user?.username },
    reviews: c.reviews,
  }));

  return [...formattedProjects, ...formattedConferences]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);
};

export const getPathCountService = async (): Promise<number> => {
  return await AppDataSource.getRepository(Path).count();
};

export const getCourseStatsService = async () => {
  const courseRepo = AppDataSource.getRepository(Course);
  const totalCourses = await courseRepo.count();
  const publishedCourses = await courseRepo.count({ where: { is_published: "yes" as any } });
  const draftCourses = await courseRepo.count({ where: { is_published: "no" as any } });

  return { totalCourses, publishedCourses, draftCourses };
};

export const getLatestNotificationsService = async () => {
  return await AppDataSource.getRepository(Notification).find({
    order: { id: "DESC" },
    take: 3,
  });
};

export const getAdminAndRoleCountsService = async () => {
  const totalAdmins = await adminRepository.count();
  const totalMentors = await mentorRepository.count();
  const totalRoles = await AppDataSource.getRepository(Role).count();

  return {
    totalAdmins: totalAdmins + totalMentors,
    adminsCount: totalAdmins,
    mentorsCount: totalMentors,
    totalRoles,
  };
};

export const getAllDashboardStatsService = async () => {
  const [
    pendingTransactions,
    unscoredProjects,
    unscoredConferences,
    unansweredSupport,
    userStats,
    soldStepsMonth,
    bannedUsers,
    dailyRevenue,
    dailyRegistrations,
    latestTransactions,
    latestRegistrations,
    latestBans,
    latestSubmissions,
    pathCount,
    courseStats,
    latestNotifications,
    adminRoleStats,
  ] = await Promise.all([
    getPendingTransactionsCountService(),
    getUnscoredProjectsCountService(),
    getUnscoredConferencesCountService(),
    getUnansweredSupportCountService(),
    getTotalUsersStatsService(),
    getSoldStepsThisMonthService(),
    getBannedUsersDetailsService(),
    getDailyRevenueLast30DaysService(),
    getDailyRegistrationsLast30DaysService(),
    getLatestTransactionsService(),
    getLatestRegistrationsService(),
    getLatestBansService(),
    getLatestSubmissionsService(),
    getPathCountService(),
    getCourseStatsService(),
    getLatestNotificationsService(),
    getAdminAndRoleCountsService(),
  ]);

  return {
    pendingTransactions,
    unscoredProjects,
    unscoredConferences,
    unansweredSupport,
    users: userStats,
    soldStepsThisMonth: soldStepsMonth,
    bannedUsersCount: bannedUsers.length,
    bannedUsers,
    dailyRevenueLast30Days: dailyRevenue,
    dailyRegistrationsLast30Days: dailyRegistrations,
    latestTransactions,
    latestRegistrations,
    latestBans,
    latestSubmissions,
    pathsCount: pathCount,
    courses: courseStats,
    latestNotifications,
    adminRoleStats,
  };
};
