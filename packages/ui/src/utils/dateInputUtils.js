import dayjs from "dayjs";
import enUS from "date-fns/locale/en-US";

// Blueprint's DateInput takes and returns ISO strings; our forms and filters keep Date objects.
export const toDateInputValue = date => {
  const day = date ? dayjs(date) : null;
  return day?.isValid() ? day.toISOString() : null;
};

export const fromDateInputValue = isoString =>
  isoString ? new Date(isoString) : null;

// Blueprint's date inputs load their date-fns locale with a dynamic import that bundlers can't
// resolve, so we pass it in. Dates are formatted with dayjs (getDayjsFormatter): the locale only
// sets the calendar's month and day names.
export const dateInputLocale = enUS;
