export {};

type User = { id: number; name: string; email: string };

type Patch<T> = {
  [K in keyof T]?: T[K];
};

type UserPatch = Patch<User>;

const p1: UserPatch = {};
const p2: UserPatch = { name: "Ivan" };
const p3: UserPatch = { email: "a@b.com" };

// помилка, бо такого поля немає в User
// const wrong1: UserPatch = { age: 20 };

// помилка, бо name має бути string
// const wrong2: UserPatch = { name: 5 };

console.log(p1, p2, p3);
