export const capitalize = (string: string) => {
  if (!string) return '';

  const [firstLetter, ...rest] = [...string];
  return `${firstLetter.toUpperCase()}${rest.join('').toLowerCase()}`;
};
