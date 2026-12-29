import { Router } from "express";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";
import {
  getPendingTransactionsCountController,
  getUnscoredProjectsCountController,
  getUnscoredConferencesCountController,
  getUnansweredSupportCountController,
  getTotalUsersStatsController,
  getSoldStepsThisMonthController,
  getBannedUsersDetailsController,
  getDailyRevenueLast30DaysController,
  getDailyRegistrationsLast30DaysController,
  getLatestTransactionsController,
  getLatestRegistrationsController,
  getLatestBansController,
  getLatestSubmissionsController,
  getPathCountController,
  getCourseStatsController,
  getLatestNotificationsController,
  getAdminAndRoleCountsController,
  getAllDashboardStatsController,
} from "./dashboard_stats.controller";

export const dashboardStatsRouter = Router();

dashboardStatsRouter.get("/pending-transactions", authenticateAdmin, isAccessAdmin, getPendingTransactionsCountController);
dashboardStatsRouter.get("/unscored-projects", authenticateAdmin, isAccessAdmin, getUnscoredProjectsCountController);
dashboardStatsRouter.get("/unscored-conferences", authenticateAdmin, isAccessAdmin, getUnscoredConferencesCountController);
dashboardStatsRouter.get("/unanswered-support", authenticateAdmin, isAccessAdmin, getUnansweredSupportCountController);
dashboardStatsRouter.get("/users-stats", authenticateAdmin, isAccessAdmin, getTotalUsersStatsController);
dashboardStatsRouter.get("/sold-steps-month", authenticateAdmin, isAccessAdmin, getSoldStepsThisMonthController);
dashboardStatsRouter.get("/banned-users", authenticateAdmin, isAccessAdmin, getBannedUsersDetailsController);
dashboardStatsRouter.get("/revenue-last-30-days", authenticateAdmin, isAccessAdmin, getDailyRevenueLast30DaysController);
dashboardStatsRouter.get("/registrations-last-30-days", authenticateAdmin, isAccessAdmin, getDailyRegistrationsLast30DaysController);
dashboardStatsRouter.get("/latest-transactions", authenticateAdmin, isAccessAdmin, getLatestTransactionsController);
dashboardStatsRouter.get("/latest-registrations", authenticateAdmin, isAccessAdmin, getLatestRegistrationsController);
dashboardStatsRouter.get("/latest-bans", authenticateAdmin, isAccessAdmin, getLatestBansController);
dashboardStatsRouter.get("/latest-submissions", authenticateAdmin, isAccessAdmin, getLatestSubmissionsController);
dashboardStatsRouter.get("/paths-count", authenticateAdmin, isAccessAdmin, getPathCountController);
dashboardStatsRouter.get("/courses-stats", authenticateAdmin, isAccessAdmin, getCourseStatsController);
dashboardStatsRouter.get("/latest-notifications", authenticateAdmin, isAccessAdmin, getLatestNotificationsController);
dashboardStatsRouter.get("/admins-roles-stats", authenticateAdmin, isAccessAdmin, getAdminAndRoleCountsController);
dashboardStatsRouter.get("/overview", authenticateAdmin, isAccessAdmin, getAllDashboardStatsController);




