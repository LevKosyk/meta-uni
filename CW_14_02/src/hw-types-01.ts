export {};

type IsString<T> = T extends string ? true : false;

type A = IsString<string>;
type B = IsString<number>;

const a: A = true;
const b: B = false;

// тут вийде true | false, бо умова застосовується до кожного типу з union окремо
// string дає true, number дає false, і результат знову збирається в union
type C = IsString<string | number>;

const c1: C = true;
const c2: C = false;

// помилка, бо IsString<number> це false
// const wrong: B = true;

console.log(a, b, c1, c2);
