export type Money = string | number;

export type Paginated<T> = { total: number; items: T[] };

export type Ok = { ok: boolean };

export type Admin = { id: string; login: string; role: "ADMIN" };
