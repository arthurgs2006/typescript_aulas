import { unique, groupBy, sumBy } from './arrayUtils.ts';

console.log(unique([1, 2, 2, 3]));

console.log(
  groupBy(
    [
      { nome: 'Arthur', idade: 20 },
      { nome: 'Davi', idade: 20 },
      { nome: 'Bruno', idade: 25 }
    ],
    'idade'
  )
);

console.log(
  sumBy(
    [
      { valor: 10 },
      { valor: 20 }
    ],
    'valor'
  )
);