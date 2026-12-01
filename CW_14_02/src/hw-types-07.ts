export {};

type User = { id: number; name: string; email: string };

type Api = {
  "GET /users/:id": {
    params: { id: number };
    response: User;
  };
  "POST /users": {
    body: { name: string; email: string };
    response: User;
  };
};

type EndpointKey = keyof Api;

type ResponseOf<E extends EndpointKey> = Api[E]["response"];

type RequestOf<E extends EndpointKey> =
  Api[E] extends { params: infer P } ? { params: P } :
  Api[E] extends { body: infer B } ? { body: B } :
  {};

const getRequest: RequestOf<"GET /users/:id"> = { params: { id: 1 } };
const postRequest: RequestOf<"POST /users"> = { body: { name: "Ivan", email: "ivan@mail.com" } };
const response: ResponseOf<"GET /users/:id"> = { id: 1, name: "Ivan", email: "ivan@mail.com" };

// помилка, бо для GET потрібні params, а не body
// const wrong1: RequestOf<"GET /users/:id"> = { body: { name: "Ivan", email: "ivan@mail.com" } };

// помилка, бо такого ендпоінта немає
// const wrong2: ResponseOf<"DELETE /users"> = response;

console.log(getRequest, postRequest, response);
