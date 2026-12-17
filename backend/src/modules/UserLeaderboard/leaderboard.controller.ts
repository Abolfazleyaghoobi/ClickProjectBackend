import { Request, Response, NextFunction } from "express";
import { LeaderboardType } from "./leaderboard.dto";
import { AppError } from "../../shared/errors/app.error";
import { getLeaderboard } from "./leaderboard.service";
import { AppDataSource } from "../../databases/data-source";


export const leaderboardController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { type, page } = req.query;
    
    // اعتبارسنجی type
    if (
      typeof type !== "string" ||
      !Object.values(LeaderboardType).includes(type as LeaderboardType)
    ) {
      throw new AppError("Invalid leaderboard type", 400);
    }

    // پردازش و اعتبارسنجی صفحه (page)
    let pageNumber = 1;
    if (page !== undefined) {
      const parsedPage = parseInt(page as string, 10);
      if (isNaN(parsedPage) || parsedPage < 1) {
        throw new AppError("Invalid page number", 400);
      }
      pageNumber = parsedPage;
    }

    // فراخوانی تابع با پاس دادن شماره صفحه
    const data = await getLeaderboard(
      type as LeaderboardType,
      AppDataSource.manager,
      pageNumber,
    );

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};