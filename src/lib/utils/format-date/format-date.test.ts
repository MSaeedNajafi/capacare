import { formatDate } from './format-date';

const dateTypes = {
  isoDate: '2024-10-07T12:20:55Z',
  dateWithHyphens: '2024-10-01',
  shortDate: '10/05/2024',
  longDate: 'October 7, 2024',
};

describe('formatDate', () => {
  it('should return the default formatted date', () => {
    expect(formatDate(dateTypes.isoDate)).toBe('October 7th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens)).toBe('October 1st, 2024');
    expect(formatDate(dateTypes.shortDate)).toBe('October 5th, 2024');
    expect(formatDate(dateTypes.longDate)).toBe('October 7th, 2024');
  });

  it('should return the formatted date with short month format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'short' })).toBe('Oct 7th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'short' })).toBe('Oct 1st, 2024');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'short' })).toBe('Oct 5th, 2024');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'short' })).toBe('Oct 7th, 2024');
  });

  it('should return the formatted date with numeric month format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'numeric' })).toBe('10 7th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'numeric' })).toBe('10 1st, 2024');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'numeric' })).toBe('10 5th, 2024');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'numeric' })).toBe('10 7th, 2024');
  });

  it('should return the formatted date with numeric day format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'short', dayFormat: 'numeric' })).toBe('Oct 7th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'short', dayFormat: 'numeric' })).toBe('Oct 1st, 2024');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'short', dayFormat: 'numeric' })).toBe('Oct 5th, 2024');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'short', dayFormat: 'numeric' })).toBe('Oct 7th, 2024');
  });

  it('should return the formatted date with 2-digit day format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'short', dayFormat: '2-digit' })).toBe('Oct 07th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'short', dayFormat: '2-digit' })).toBe('Oct 01st, 2024');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'short', dayFormat: '2-digit' })).toBe('Oct 05th, 2024');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'short', dayFormat: '2-digit' })).toBe('Oct 07th, 2024');
  });

  it('should return the formatted date with numeric year format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: 'numeric' })).toBe('Oct 07th, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: 'numeric' })).toBe('Oct 01st, 2024');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: 'numeric' })).toBe('Oct 05th, 2024');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: 'numeric' })).toBe('Oct 07th, 2024');
  });

  it('should return the formatted date with 2-digit year format', () => {
    expect(formatDate(dateTypes.isoDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: '2-digit' })).toBe('Oct 07th, 24');
    expect(formatDate(dateTypes.dateWithHyphens, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: '2-digit' })).toBe('Oct 01st, 24');
    expect(formatDate(dateTypes.shortDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: '2-digit' })).toBe('Oct 05th, 24');
    expect(formatDate(dateTypes.longDate, { monthFormat: 'short', dayFormat: '2-digit', yearFormat: '2-digit' })).toBe('Oct 07th, 24');
  });

  it('should return the formatted date without the day suffix', () => {
    expect(formatDate(dateTypes.isoDate, { includeDaySuffix: false })).toBe('October 7, 2024');
    expect(formatDate(dateTypes.dateWithHyphens, { includeDaySuffix: false })).toBe('October 1, 2024');
    expect(formatDate(dateTypes.shortDate, { includeDaySuffix: false })).toBe('October 5, 2024');
    expect(formatDate(dateTypes.longDate, { includeDaySuffix: false })).toBe('October 7, 2024');
  });
});
