// Topics: variables, conditionals, loops, functions
// Topic display names (Spanish) live in src/utils/topicLabels.js
//
// 12 normal challenges (3 per topic) + 4 bonus challenges (1 per topic).
// Bonus challenges only enter the queue once the player crosses 100 points.

export const TOPICS = ['variables', 'conditionals', 'loops', 'functions'];

export const questions = [
  // --- variables (3 normal + 1 bonus) ---
  {
    id: 'var-1',
    topic: 'variables',
    difficulty: 'normal',
    code: `const nombre = "Ana";
nombre = "María";
console.log(nombre);`,
    options: [
      'Falta declarar la variable nombre',
      'No se puede reasignar una constante: usa let',
      'console.log no acepta variables',
      'Faltan comillas en "María"',
    ],
    correctIndex: 1,
    explanation:
      'const crea una referencia inmutable. Para reasignar el valor, declárala con let.',
  },
  {
    id: 'var-2',
    topic: 'variables',
    difficulty: 'normal',
    code: `let total = "10";
let extra = 5;
console.log(total + extra);`,
    options: [
      'Imprime 15 correctamente',
      'total es string: hay que convertirla con Number(total)',
      'extra debe ser declarada con const',
      'console.log no concatena strings',
    ],
    correctIndex: 1,
    explanation:
      'Al concatenar un string con un número, el resultado es "105". Convierte total con Number() para sumar.',
  },
  {
    id: 'var-3',
    topic: 'variables',
    difficulty: 'normal',
    code: `console.log(precio);
let precio = 100;`,
    options: [
      'Funciona porque let tiene hoisting completo',
      'Error: precio se usa antes de su declaración (TDZ)',
      'Falta punto y coma después de console.log',
      'precio debería ser const',
    ],
    correctIndex: 1,
    explanation:
      'Las variables let viven en la "Temporal Dead Zone" hasta su declaración: usarlas antes lanza ReferenceError.',
  },
  {
    id: 'var-bonus',
    topic: 'variables',
    difficulty: 'bonus',
    code: `const config = { debug: true };
config = { debug: false };
console.log(config.debug);`,
    options: [
      'config se reasigna sin problema',
      'Imprime true porque debug no cambia',
      'No se puede reasignar config (const), pero sí mutar sus propiedades',
      'console.log no muestra booleanos',
    ],
    correctIndex: 2,
    explanation:
      'const impide reasignar la variable, pero los objetos siguen siendo mutables: config.debug = false sí funciona.',
  },

  // --- conditionals (3 normal + 1 bonus) ---
  {
    id: 'cond-1',
    topic: 'conditionals',
    difficulty: 'normal',
    code: `let edad = 17;
if (edad = 18) {
  console.log("Mayor de edad");
} else {
  console.log("Menor de edad");
}`,
    options: [
      'Falta el punto y coma al final',
      'Debe ser == 18 en lugar de = 18',
      'La variable edad debe ser const',
      'Falta cerrar la llave del if',
    ],
    correctIndex: 1,
    explanation:
      '= asigna, == o === comparan. Aquí estás asignando 18 a edad, no comparándola.',
  },
  {
    id: 'cond-2',
    topic: 'conditionals',
    difficulty: 'normal',
    code: `let hora = 14;
if (hora > 12) {
  console.log("Tarde");
} else if (hora > 18) {
  console.log("Noche");
}`,
    options: [
      'El else if nunca se ejecuta porque hora > 12 lo absorbe',
      'Falta un else final',
      'hora debería declararse con const',
      'console.log no acepta condiciones',
    ],
    correctIndex: 0,
    explanation:
      'Cualquier hora > 18 también es > 12, así que la primera rama gana. Hay que invertir el orden o ajustar el rango.',
  },
  {
    id: 'cond-3',
    topic: 'conditionals',
    difficulty: 'normal',
    code: `let user = null;
if (user.nombre === "Ana") {
  console.log("Hola Ana");
}`,
    options: [
      'Faltan comillas alrededor de Ana',
      'TypeError: no se puede leer .nombre de null',
      'Debería usar == en vez de ===',
      'Falta declarar la variable nombre',
    ],
    correctIndex: 1,
    explanation:
      'Acceder a una propiedad de null lanza TypeError. Verifica primero: if (user && user.nombre === "Ana").',
  },
  {
    id: 'cond-bonus',
    topic: 'conditionals',
    difficulty: 'bonus',
    code: `let valor = "0";
if (valor) {
  console.log("verdadero");
} else {
  console.log("falso");
}`,
    options: [
      'Imprime "falso" porque "0" es falsy',
      'Imprime "verdadero": "0" es un string no vacío (truthy)',
      'Lanza un error porque valor es string',
      'Imprime "0" literalmente',
    ],
    correctIndex: 1,
    explanation:
      'En JS, todos los strings no vacíos son truthy — incluido "0". Solo "" es falsy.',
  },

  // --- loops (3 normal + 1 bonus) ---
  {
    id: 'loop-1',
    topic: 'loops',
    difficulty: 'normal',
    code: `for (let i = 0; i <= 5; i++) {
  console.log(i);
}`,
    options: [
      'No tiene errores: imprime 0..5',
      'Falta declarar i con var',
      'El bucle nunca termina',
      'Falta llamar a console.log',
    ],
    correctIndex: 0,
    explanation:
      'El bucle imprime 0, 1, 2, 3, 4 y 5. Si quisieras 0..4 deberías usar i < 5.',
  },
  {
    id: 'loop-2',
    topic: 'loops',
    difficulty: 'normal',
    code: `let i = 0;
while (i < 3) {
  console.log(i);
}`,
    options: [
      'Bucle infinito: nunca incrementas i',
      'while no admite condiciones numéricas',
      'Falta declarar i con const',
      'console.log requiere un return',
    ],
    correctIndex: 0,
    explanation:
      'i siempre vale 0, así que i < 3 siempre es true. Añade i++ dentro del while.',
  },
  {
    id: 'loop-3',
    topic: 'loops',
    difficulty: 'normal',
    code: `const items = ["a", "b", "c"];
for (let i = 0; i <= items.length; i++) {
  console.log(items[i]);
}`,
    options: [
      'Imprime correctamente "a", "b", "c"',
      'Off-by-one: i <= length imprime undefined al final',
      'Falta el punto y coma del for',
      'items debería ser un objeto',
    ],
    correctIndex: 1,
    explanation:
      'i llega hasta items.length, pero el último índice válido es length - 1. Usa i < items.length.',
  },
  {
    id: 'loop-bonus',
    topic: 'loops',
    difficulty: 'bonus',
    code: `const nums = [1, 2, 3];
const dobles = nums.map(n => {
  n * 2;
});
console.log(dobles);`,
    options: [
      'Imprime [2, 4, 6]',
      'El callback con llaves no retorna nada: imprime [undefined, undefined, undefined]',
      'map no funciona con números',
      'Falta declarar nums con let',
    ],
    correctIndex: 1,
    explanation:
      'Cuando una arrow function usa llaves {}, necesitas un return explícito. Sin él, map recibe undefined.',
  },

  // --- functions (3 normal + 1 bonus) ---
  {
    id: 'fn-1',
    topic: 'functions',
    difficulty: 'normal',
    code: `function suma(a, b) {
  a + b;
}
console.log(suma(2, 3));`,
    options: [
      'Imprime 5 sin problema',
      'Falta el return dentro de la función',
      'console.log no acepta funciones',
      'Los parámetros deben ir entre llaves',
    ],
    correctIndex: 1,
    explanation:
      'Sin return, la función devuelve undefined. Cambia a return a + b.',
  },
  {
    id: 'fn-2',
    topic: 'functions',
    difficulty: 'normal',
    code: `const saludar = (nombre) => {
  return "Hola, " + nombre;
}
saludar();`,
    options: [
      'Falta el punto y coma al final',
      'nombre llega como undefined: hay que pasar argumento o dar valor por defecto',
      'Las arrow functions no aceptan parámetros',
      'return solo funciona dentro de function',
    ],
    correctIndex: 1,
    explanation:
      'Si no pasas argumento, nombre es undefined y obtienes "Hola, undefined". Usa (nombre = "amigo") como default.',
  },
  {
    id: 'fn-3',
    topic: 'functions',
    difficulty: 'normal',
    code: `function contador() {
  count = (count || 0) + 1;
  return count;
}`,
    options: [
      'count se vuelve global implícita: declárala con let dentro o fuera',
      'No se puede usar || con números',
      'Falta el parámetro count',
      'return debería ser console.log',
    ],
    correctIndex: 0,
    explanation:
      'Sin let/const/var, count se crea como global accidental. En modo estricto incluso lanza error.',
  },
  {
    id: 'fn-bonus',
    topic: 'functions',
    difficulty: 'bonus',
    code: `const obj = {
  nombre: "Ana",
  saludar: () => {
    return "Hola, " + this.nombre;
  }
};
console.log(obj.saludar());`,
    options: [
      'Imprime "Hola, Ana"',
      'Las arrow functions no atan this: this.nombre es undefined',
      'Falta declarar this',
      'obj debería ser una clase',
    ],
    correctIndex: 1,
    explanation:
      'Las arrow functions toman this del scope donde se definen, no del objeto. Usa una función normal o nombre directamente.',
  },
];

// 7 normal challenges curated for the main flow (matches the "2 / 7" header in the mockup)
export const NORMAL_ROUND_IDS = [
  'var-1',
  'cond-1',
  'loop-1',
  'fn-1',
  'var-2',
  'cond-2',
  'loop-2',
];

export const BONUS_ROUND_IDS = [
  'var-bonus',
  'cond-bonus',
  'loop-bonus',
  'fn-bonus',
];

export function getNormalRound() {
  return NORMAL_ROUND_IDS.map((id) => questions.find((q) => q.id === id));
}

export function getBonusRound() {
  return BONUS_ROUND_IDS.map((id) => questions.find((q) => q.id === id));
}
