export {};

type User = {
  id: number;
  name: string;
};

type ElementType<T> = T extends (infer U)[] ? U : T;

type A = ElementType<User[]>;
type B = ElementType<number>;

const a: A = { id: 1, name: "Ivan" };
const b: B = 7;

// помилка, бо A це один User, а не масив
// const wrong: A = [{ id: 1, name: "Ivan" }];

console.log(a, b);
