import { format, isValid, parse, parseISO } from 'date-fns';

const LOCAL_DATE_TIME_PATTERN = "yyyy-MM-dd'T'HH:mm";

function toDate(value?: string | Date | null) {
  if (!value) return null;

  if (value instanceof Date) {
    return isValid(value) ? value : null;
  }

  const trimmedValue = value.trim();
  if (!trimmedValue) return null;

  // Pattern for yyyy-MM-ddTHH:mm or yyyy-MM-ddTHH:mm:ss
  const localDateTimeMatch = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmedValue);
  const localDateMatch = /^\d{4}-\d{2}-\d{2}$/.test(trimmedValue);

  // If it's a local date-time string from an input, append IST offset (+05:30) 
  // to ensure consistent parsing as Indian time regardless of server timezone.
  if (localDateTimeMatch && !trimmedValue.includes('Z') && !trimmedValue.includes('+')) {
    return parseISO(`${trimmedValue}:00+05:30`);
  }

  const parsedDate = localDateMatch
    ? parse(trimmedValue, 'yyyy-MM-dd', new Date())
    : parseISO(trimmedValue);

  return isValid(parsedDate) ? parsedDate : null;
}

export function parseBookingDateTime(value?: string | Date | null) {
  return toDate(value);
}

export function normalizeBookingDateTime(value?: string | Date | null) {
  const parsedDate = toDate(value);
  return parsedDate ?? new Date();
}

export function formatBookingDate(value?: string | Date | null) {
  const parsedDate = toDate(value);
  return parsedDate ? format(parsedDate, 'dd MMM yyyy') : 'N/A';
}

export function formatBookingTime(value?: string | Date | null) {
  const parsedDate = toDate(value);
  return parsedDate ? format(parsedDate, 'hh:mm a') : 'N/A';
}

export function formatBookingDateTime(value?: string | Date | null) {
  const parsedDate = toDate(value);
  return parsedDate ? format(parsedDate, 'dd MMM yyyy, HH:mm') : 'N/A';
}

export function formatBookingDateTimeLocalInput(value?: string | Date | null) {
  const parsedDate = toDate(value);
  return parsedDate ? format(parsedDate, LOCAL_DATE_TIME_PATTERN) : '';
}

export function getTodayLocalDateInputValue() {
  return format(new Date(), 'yyyy-MM-dd');
}
