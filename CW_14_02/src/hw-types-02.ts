export {};

type OnlyNumbers<T> = T extends number ? T : never;

type A = OnlyNumbers<string | number | boolean>;
type B = OnlyNumbers<number | number[]>;

const a: A = 5;
const b: B = 10;

// помилка, бо в A залишився тільки number
// const wrongA: A = "text";

// помилка, бо number[] відфільтрувався
// const wrongB: B = [1, 2];

console.log(a, b);
