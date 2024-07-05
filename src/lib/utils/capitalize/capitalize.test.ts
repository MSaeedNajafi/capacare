import { capitalize } from './capitalize';

describe('capitalize', () => {
  it('should capitalize the first letter of a lower case string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('should capitalize the first letter of an upper case string', () => {
    expect(capitalize('HELLO')).toBe('Hello');
  });

  it('should return an empty string if the input is an empty string', () => {
    expect(capitalize('')).toBe('');
  });

  it('should return the same string if its already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });
});
