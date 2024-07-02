// TODO:AP - Implement unit test
export const capitalize = (string: string) => {
  const [firstLetter, ...rest] = [...string];
  return `${firstLetter.toUpperCase()}${rest.join('')}`;
};
