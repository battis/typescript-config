import { isKey, Key } from './Key';

// https://stackoverflow.com/a/51399781/294171
export type ArrayElement<ArrayType extends readonly unknown[]> =
  ArrayType extends readonly (infer ElementType)[] ? ElementType : never;

export function isEntries<K extends Key = Key, V = unknown>(
  obj: unknown,
  isK?: (k: unknown) => k is K,
  isV?: (v: unknown) => v is V
): obj is [K, V][] {
  return (
    Array.isArray(obj) &&
    (obj.length === 0 ||
      obj.reduce(
        (entries, elt) =>
          entries &&
          Array.isArray(elt) &&
          elt.length == 2 &&
          ((!isK && isKey(elt[0])) || (isK && isK(elt[0]))) &&
          (!isV || isV(elt[1])),
        true
      ))
  );
}

function sortByKey<
  T extends object,
  K extends keyof T = keyof T,
  V extends any = any
>(
  list: T[],
  comparator: <C extends T[K] | V>(a: C, b: C) => boolean,
  key: K,
  transform?: (prop: T[K]) => V
) {
  return list.sort((a, b) => {
    const _a = transform ? transform(a[key]) : a[key];
    const _b = transform ? transform(b[key]) : b[key];
    if (comparator(_a, _b)) {
      return 1;
    } else if (_a == _b) {
      return 0;
    }
    return -1;
  });
}

function order<
  T extends object,
  K extends keyof T = keyof T,
  V extends any = any
>(comparator: <C extends T[K] | V>(a: C, b: C) => boolean) {
  return (list: T[]) => ({
    by: (key: K, transform?: (value: T[K]) => V) =>
      sortByKey(list, comparator, key, transform)
  });
}

export function ascendingOrder<T extends object>(list: T[]) {
  return order<T>((a, b) => a > b)(list);
}

export function descendingOrder<T extends object>(list: T[]) {
  return order<T>((a, b) => a < b)(list);
}
