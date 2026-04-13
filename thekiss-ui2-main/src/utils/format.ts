const MonthsShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const formatBlogDate = (dateStr: string) => {
  const dateObj = new Date(dateStr);
  return `${
    MonthsShort[dateObj.getMonth()]
  } ${dateObj.getDate()}, ${dateObj.getFullYear()}`;
};

export function removeTags(str: string | null) {
  if (!str) {
    return "";
  }

  return str?.toString()?.replace(/(<([^>]+)>)/gi, "");
}
export const humanizeDuration = (seconds: number) => {
  const [begin, end] = seconds >= 3600 ? [11, 19] : [14, 19];

  const date = new Date(0);

  date.setSeconds(seconds);
  return date.toISOString().substring(begin, end);
};
