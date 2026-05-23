import { unique, groupBy, sumBy } from './arrayUtils.js';

console.log('=== UNIQUE ===');

// Exemplo 1
console.log(
  unique([1, 2, 2, 3, 4, 4])
);

// Exemplo 2
console.log(
  unique(['a', 'b', 'a', 'c'])
);


console.log('\n=== GROUP BY ===');

// Exemplo 1
const pessoas = [
  { nome: 'Arthur', idade: 20 },
  { nome: 'Davi', idade: 20 },
  { nome: 'Bruno', idade: 25 }
];

console.log(
  groupBy(pessoas, 'idade')
);


// Exemplo 2
const produtos = [
  { nome: 'Mouse', categoria: 'Periférico' },
  { nome: 'Teclado', categoria: 'Periférico' },
  { nome: 'Monitor', categoria: 'Tela' }
];

console.log(
  groupBy(produtos, 'categoria')
);


console.log('\n=== SUM BY ===');

// Exemplo 1
console.log(
  sumBy(
    [
      { valor: 10 },
      { valor: 20 },
      { valor: 30 }
    ],
    'valor'
  )
);


// Exemplo 2
console.log(
  sumBy(
    [
      { pontos: 100 },
      { pontos: 50 }
    ],
    'pontos'
  )
);