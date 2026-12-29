import { RequestHandler } from "express";
import {
  getPendingTransactionsCountService,
  getUnscoredProjectsCountService,
  getUnscoredConferencesCountService,
  getUnansweredSupportCountService,
  getTotalUsersStatsService,
  getSoldStepsThisMonthService,
  getBannedUsersDetailsService,
  getDailyRevenueLast30DaysService,
  getDailyRegistrationsLast30DaysService,
  getLatestTransactionsService,
  getLatestRegistrationsService,
  getLatestBansService,
  getLatestSubmissionsService,
  getPathCountService,
  getCourseStatsService,
  getLatestNotificationsService,
  getAdminAndRoleCountsService,
  getAllDashboardStatsService,
} from "./dashboard_stats.service";
import { decodeToken } from "../../shared/utils/decode";
import { AppError } from "../../shared/errors/app.error";
import { isPermissions } from "../../shared/utils/isPermissions";

export const getPendingTransactionsCountController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const count = await getPendingTransactionsCountService();
    res.status(200).json({ count });
  } catch (error) {
    return next(error);
  }
};

export const getUnscoredProjectsCountController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const count = await getUnscoredProjectsCountService();
    res.status(200).json({ count });
  } catch (error) {
    return next(error);
  }
};

export const getUnscoredConferencesCountController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const count = await getUnscoredConferencesCountService();
    res.status(200).json({ count });
  } catch (error) {
    return next(error);
  }
};

export const getUnansweredSupportCountController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const count = await getUnansweredSupportCountService();
    res.status(200).json({ count });
  } catch (error) {
    return next(error);
  }
};

export const getTotalUsersStatsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const stats = await getTotalUsersStatsService();
    res.status(200).json(stats);
  } catch (error) {
    return next(error);
  }
};

export const getSoldStepsThisMonthController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const stats = await getSoldStepsThisMonthService();
    res.status(200).json(stats);
  } catch (error) {
    return next(error);
  }
};

export const getBannedUsersDetailsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const bannedUsers = await getBannedUsersDetailsService();
    res.status(200).json(bannedUsers);
  } catch (error) {
    return next(error);
  }
};

export const getDailyRevenueLast30DaysController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getDailyRevenueLast30DaysService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getDailyRegistrationsLast30DaysController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getDailyRegistrationsLast30DaysService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getLatestTransactionsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getLatestTransactionsService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getLatestRegistrationsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getLatestRegistrationsService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getLatestBansController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getLatestBansService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getLatestSubmissionsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = await getLatestSubmissionsService();
    res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getPathCountController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const count = await getPathCountService();
    res.status(200).json({ count });
  } catch (error) {
    return next(error);
  }
};

export const getCourseStatsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const stats = await getCourseStatsService();
    res.status(200).json(stats);
  } catch (error) {
    return next(error);
  }
};

export const getLatestNotificationsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const notifications = await getLatestNotificationsService();
    res.status(200).json(notifications);
  } catch (error) {
    return next(error);
  }
};

export const getAdminAndRoleCountsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const stats = await getAdminAndRoleCountsService();
    res.status(200).json(stats);
  } catch (error) {
    return next(error);
  }
};

export const getAllDashboardStatsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) throw new AppError("توکن احراز هویت یافت نشد", 401);
    const decode = decodeToken(token);
    if (!decode || !decode.id) throw new AppError("توکن نامعتبر است", 401);
    const resultPermission = await isPermissions(decode.id);

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const stats = await getAllDashboardStatsService();
    res.status(200).json(stats);
  } catch (error) {
    return next(error);
  }
};
