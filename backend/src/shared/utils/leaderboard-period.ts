import moment from "moment-jalaali";

moment.loadPersian({ usePersianDigits: false });

export const getLeaderboardPeriods = () => {
  const now = moment().utcOffset("+03:30");

  const jalaliYear = now.jYear();
  const jalaliMonth = now.jMonth() + 1;

  // شروع هفته از شنبه
  const weekStart = now.clone().startOf("day");

  const dayOfWeek = weekStart.day();
  const daysSinceSaturday = (dayOfWeek + 1) % 7;

  weekStart.subtract(daysSinceSaturday, "days");

  return {
    weeklyPeriod: weekStart.format("YYYY-MM-DD"),

    monthlyPeriod: `${jalaliYear}-${String(jalaliMonth).padStart(2, "0")}`,

    yearlyPeriod: String(jalaliYear),
  };
};