type DateFormatOptions = {
  locale?: string;
  monthFormat?: 'long' | 'short' | 'numeric';
  dayFormat?: 'numeric' | '2-digit';
  yearFormat?: 'numeric' | '2-digit';
  includeDaySuffix?: boolean;
};

export const formatDate = (dateString: string, options: DateFormatOptions = {}) => {
  const {
    locale = 'en-US', // Default locale is 'en-US'
    monthFormat = 'long', // Default month format (can be 'long' (October), 'short' (Oct), 'numeric' (10))
    dayFormat = 'numeric', // Default day format (can be 'numeric' (7), '2-digit' (07))
    yearFormat = 'numeric', // Default year format (can be 'numeric' (2024), '2-digit' (24))
    includeDaySuffix = true, // Option to include or exclude day suffix (true by default)
  } = options;

  const date = new Date(dateString);

  // Create the formatter with the provided options
  const formatter = new Intl.DateTimeFormat(locale, {
    month: monthFormat,
    day: dayFormat,
    year: yearFormat,
  });

  // Extract the parts from the formatted date (month, day, year)
  const [{ value: month }, , { value: day }, , { value: year }] = formatter.formatToParts(date);

  // Function to get the correct day suffix (st, nd, rd, th)
  const getDaySuffix = (day: string) => {
    if (!includeDaySuffix) return '';

    const dayNumber = parseInt(day, 10);

    return dayNumber % 10 === 1 && dayNumber !== 11
      ? 'st'
      : dayNumber % 10 === 2 && dayNumber !== 12
        ? 'nd'
        : dayNumber % 10 === 3 && dayNumber !== 13
          ? 'rd'
          : 'th';
  };

  // Return the formatted date with the day and optional suffix
  const suffix = getDaySuffix(day);
  return `${month} ${day}${suffix}, ${year}`;
};
