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
    const { type } = req.query;
    

    if (
      typeof type !== "string" ||
      !Object.values(LeaderboardType).includes(type as LeaderboardType)
    ) {
      throw new AppError("Invalid leaderboard type", 400);
    }

    const data = await getLeaderboard(
      type as LeaderboardType,
      AppDataSource.manager,
    );

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};