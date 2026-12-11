export function isRecord<
  K extends string | number | symbol = string | number | symbol,
  V = unknown
>(
  obj: unknown,
  isK?: (k: unknown) => k is K,
  isV?: (v: unknown) => v is V
): obj is Record<K, V> {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    Object.keys(obj).reduce(
      (result, key) =>
        result &&
        (!isK || isK(key)) &&
        (!isV || isV(obj[key as keyof typeof obj])),
      true
    ) &&
    [
      Function,
      Boolean,
      Error,
      Number,
      Date,
      String,
      RegExp,
      Array,
      Uint8Array,
      Uint16Array,
      Uint32Array,
      Int16Array,
      Int32Array,
      Float32Array,
      Float64Array,
      Map,
      Set,
      WeakMap,
      WeakSet,
      ArrayBuffer,
      DataView,
      Promise,
      DisposableStack,
      AsyncDisposableStack,
      FormData
    ].reduce((result, T) => result && !(obj instanceof T), true)
  );
}

export type Primitive =
  string | number | boolean | bigint | symbol | null | undefined;
export type BuiltIn = Primitive | Function | Date | RegExp;

export type LeafTypes<
  RecordType,
  UnwrapArrays extends boolean = false,
  Leaf = BuiltIn
> = RecordType extends Leaf
  ? RecordType
  : RecordType extends ReadonlyArray<infer U>
    ? UnwrapArrays extends true
      ? LeafTypes<U, UnwrapArrays>
      : RecordType
    : RecordType extends object
      ? {
          [K in keyof RecordType]: LeafTypes<RecordType[K], UnwrapArrays>;
        }[keyof RecordType]
      : RecordType;
export type SubtreeTypes<
  RecordType,
  UnwrapArrays extends boolean = false,
  Leaf = BuiltIn
> = RecordType extends object
  ? RecordType[keyof RecordType] | LeafTypes<RecordType, UnwrapArrays, Leaf>
  : RecordType;

export type NestedKeyOf<
  RecordType,
  UnwrapArrays extends boolean = false,
  Leaf = BuiltIn
> = RecordType extends object
  ? RecordType extends Leaf
    ? never
    : RecordType extends Array<infer U>
      ? UnwrapArrays extends true
        ? NestedKeyOf<U>
        : never
      : {
          [K in keyof RecordType]: K | NestedKeyOf<RecordType[K]>;
        }[keyof RecordType]
  : never;
export type NestedPathOf<RecordType, Leaf = BuiltIn> = RecordType extends object
  ? RecordType extends Leaf
    ? never
    : {
        [
          K in keyof RecordType & (string | number)
        ]: RecordType[K] extends object
          ? `${K}` | `${K}.${NestedPathOf<RecordType[K]>}`
          : `${K}`;
      }[keyof RecordType & (string | number)]
  : never;
