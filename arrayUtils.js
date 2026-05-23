// retira valores duplicados de um array
export const unique = arr => [...new Set(arr)];
// agrupa os elementos do array, com uma key
export const groupBy = (arr, key) => arr.reduce((acc, obj) => {
    (acc[obj[key]] = acc[obj[key]] || []).push(obj);
    return acc;
}, {});
//Realiza a soma dos valores de um array
export const sumBy = (arr, key) => arr.reduce((total, obj) => total + (obj[key] ?? 0), 0);