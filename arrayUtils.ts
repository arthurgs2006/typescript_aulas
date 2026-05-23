// retira valores duplicados de um array
export const unique = <T>(arr: T[]): T[] => {
  return [...new Set(arr)];
};


// agrupa os elementos do array, com uma key
export const groupBy = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T
): Record<string, T[]> => {

  return arr.reduce((acc, obj) => {

    const group = String(obj[key]);

    (acc[group] = acc[group] || []).push(obj);

    return acc;

  }, {} as Record<string, T[]>);
};


//Realiza a soma dos valores de um array
export const sumBy = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T
): number => {

  return arr.reduce((total, obj) => {

    return total + Number(obj[key] ?? 0);

  }, 0);
};