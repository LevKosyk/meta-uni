export {};

type User = { id: number; name: string; email: string };

type PatchWithoutId<T> = {
  [K in Exclude<keyof T, "id">]?: T[K];
};

type UserPatch = PatchWithoutId<User>;

const p1: UserPatch = {};
const p2: UserPatch = { name: "Ivan" };
const p3: UserPatch = { email: "a@b.com" };

// помилка, бо id прибрали з типу
// const wrong: UserPatch = { id: 1, name: "Ivan" };

console.log(p1, p2, p3);
