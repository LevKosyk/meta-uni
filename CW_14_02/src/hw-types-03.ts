export {};

type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<number>>;
type B = UnwrapPromise<string>;

const a: A = 42;
const b: B = "hello";

// помилка, бо A це number, а не Promise
// const wrong: A = Promise.resolve(42);

console.log(a, b);
