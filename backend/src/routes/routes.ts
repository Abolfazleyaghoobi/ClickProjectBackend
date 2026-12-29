import { Router } from "express";
import {
  globalRouter,
  usersAuthRouter,
  usersProfileRouter,
} from "../modules/users/users.routes";
import { mediaRouter } from "../modules/media/media.route";
import { achievementRouter } from "../modules/achievement/achievement.route";
import { certificateTypeRouter } from "../modules/certificateType/certificateType.route";
import { adminRouter } from "../modules/admin/admin.route";
import { pathRouter } from "../modules/path/path.route";
import { coursesRouter } from "../modules/courses/courses.route";
import { coursesPathRouter } from "../modules/courses_path/courses_path.route";
import { studyDeskRouter } from "../modules/study_desk/study_desk.route";
import { notificationsRouter } from "../modules/notification/notifications.route";
import { supportRouter } from "../modules/support/support.route";
import leaderboardRouter from "../modules/UserLeaderboard/leaderboard.routes";
import { cardRoute } from "../modules/card/card.route";
import { transactionRouter } from "../modules/transaction/payment.route";
import { rolesRouter } from "../modules/roles/roles.route";
import { permissionsRouter } from "../modules/permissions/permissions.route";
import { userBanRouter } from "../modules/bans/user_ban.route";
import { dashboardStatsRouter } from "../modules/dashboard_stats/dashboard_stats.route";

export const apiRoute = Router();

// auth
apiRoute.use("/auth", usersAuthRouter);

// profile
apiRoute.use("/profile", usersProfileRouter);

// uploade media
apiRoute.use("/upload", mediaRouter);

// achievement
apiRoute.use("/achievement", achievementRouter);

// certificate type
apiRoute.use("/crttype", certificateTypeRouter);
 
// rout admin
apiRoute.use("/admin", adminRouter);

// route path
apiRoute.use("/path", pathRouter); 

// global route
apiRoute.use("/global", globalRouter);

// route courses
apiRoute.use("/course", coursesRouter);

// route course_path

apiRoute.use("/course_path", coursesPathRouter);

// study desk route
apiRoute.use("/study_desk", studyDeskRouter);

// notification
apiRoute.use("/notification", notificationsRouter);

// route  support
apiRoute.use("/support", supportRouter);

// leaderboardRouter

apiRoute.use("/leaderboard", leaderboardRouter);

// card route

apiRoute.use("/card", cardRoute);


// transaction route

// roles route
apiRoute.use("/roles", rolesRouter);
// permissions route
apiRoute.use("/permissions", permissionsRouter);

// user ban route
apiRoute.use("/bans", userBanRouter);



// transaction route
apiRoute.use("/transaction",transactionRouter);

// dashboard stats route
apiRoute.use("/dashboard-stats", dashboardStatsRouter);
