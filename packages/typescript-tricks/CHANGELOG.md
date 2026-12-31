# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [0.8.14](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.13...typescript-tricks/0.8.14) (2026-12-31)

### Bug Fixes

* more flexible ArrayElement<T> ([fd95829](https://github.com/battis/typescript-config/commit/fd9582989a76b91a287ddd1de10ab09b71af5dbf))
## [0.8.13](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.12...typescript-tricks/0.8.13) (2026-12-30)

### Bug Fixes

* bump dependencies (and restructure workspace catalogs) ([3650467](https://github.com/battis/typescript-config/commit/3650467154cd2dd26722192785ff056d824cfbb5))
## [0.8.12](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.11...typescript-tricks/0.8.12) (2026-12-11)

### Features

* configurable Leaf type ([747930c](https://github.com/battis/typescript-config/commit/747930c9ac6f429bef38eb2359331d1588058c6b))
## [0.8.11](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.10...typescript-tricks/0.8.11) (2026-12-10)

### Features

* add NestedKeyOf<RecordType> and NestedPathOf<RecordType> ([2212d19](https://github.com/battis/typescript-config/commit/2212d19ebb8bfe092b6ae1e63c14114b22b4e2db))
## [0.8.10](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.9...typescript-tricks/0.8.10) (2026-12-10)

### Bug Fixes

* include DOM for some types ([3ae4cb8](https://github.com/battis/typescript-config/commit/3ae4cb8a37e50c02aaaa5905f333efc0109fad77))
* loosen up exports for more flexibility ([a0b368d](https://github.com/battis/typescript-config/commit/a0b368db2e4754338d72a22e3e16a844b25bffb5))
## [0.8.9](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.8...typescript-tricks/0.8.9) (2026-12-09)

### Features

* extract LeafTypes and SubTreeTypes of Records ([925a044](https://github.com/battis/typescript-config/commit/925a044af5c58dab3bd3cde4b8bef917a15695fb))

### Bug Fixes

* bump dependencies ([b9c7c21](https://github.com/battis/typescript-config/commit/b9c7c217474303da62a8cbdc553e245d3a43ee41))
## [0.8.8](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.7...typescript-tricks/0.8.8) (2026-12-07)

### Features

* ascendingOrder() and descendingOrder() generic object sort by field ([675de12](https://github.com/battis/typescript-config/commit/675de1298fb09bddd4166143a42d0a26b464f6aa))
## [0.8.7](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.6...typescript-tricks/0.8.7) (2026-09-30)

### Features

* added WritableKeys, ReadonlyKeys, RequiredKeys, OptionalKeys ([8c18a14](https://github.com/battis/typescript-config/commit/8c18a147e114f036813d71dda4eb7b77fb14c6b1))
## [0.8.6](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.5...typescript-tricks/0.8.6) (2026-08-02)

### Bug Fixes

* clean up peer dependency versoning ([8662652](https://github.com/battis/typescript-config/commit/866265250bec732b0f13273561652587df75eba4))
## [0.8.5](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.4...typescript-tricks/0.8.5) (2026-07-02)


### Features

* add EmptyObject type ([96a565b](https://github.com/battis/typescript-config/commit/96a565ba9bbb108f45e1a18a18cf792208dd5ce3))

## [0.8.4](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.3...typescript-tricks/0.8.4) (2026-06-30)


### Bug Fixes

* standardize workspace package configuration ([2dac8c8](https://github.com/battis/typescript-config/commit/2dac8c859257d34117b1e14552fb9381ff45f921))

## [0.8.3](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.2...typescript-tricks/0.8.3) (2026-06-29)


### Bug Fixes

* major dependency bumps ([0f9b96d](https://github.com/battis/typescript-config/commit/0f9b96dff4438134198e4b3f8329592b070a564d))

## [0.8.2](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.1...typescript-tricks/0.8.2) (2026-03-12)


### Features

* isNonEmptyString() & NonEmptyString ([06cd18c](https://github.com/battis/typescript-config/commit/06cd18c4528e1efc1e9c78c60861fb8c9aef308f))

## [0.8.1](https://github.com/battis/typescript-config/compare/typescript-tricks/0.8.0...typescript-tricks/0.8.1) (2026-03-10)


### Features

* isIterable() ([38044eb](https://github.com/battis/typescript-config/commit/38044ebd2b76068c57829df55666a6216bd0f0e0))


### Bug Fixes

* increased type-safety on isEntries key-checking ([1ec0979](https://github.com/battis/typescript-config/commit/1ec097918c40e8332723c8a4d8f8d417130658a5))

## [0.8.0](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.9...typescript-tricks/0.8.0) (2026-03-07)


### ⚠ BREAKING CHANGES

* deprecate getEnumValue in favor of normal TypeScript usage
* deprecate Mixin
* deprecate Constructor and related methods
* deprecate Nullable, Optional, AssociativeArray, JSONPrimitiveTypes, Subset
* deprecate Coerce
* deprecate isError and CoerceError, preferring built-in Error.isError

### Features

* describe generic keyof types (string|number|symbol) as Key ([47a89d9](https://github.com/battis/typescript-config/commit/47a89d9a7fc7df631fccbbe666eed3dfb675dc40))
* identify an array of entries with isEntries() ([e97da7a](https://github.com/battis/typescript-config/commit/e97da7ac3bac43f109ff989e252665a7f5c34868))
* identify keys and keys of objects with isKey() and isKeyof() ([87aedd8](https://github.com/battis/typescript-config/commit/87aedd82ee4ab0e45f71fa7fa52dd4803fcfe207))
* optional type detection with isRecord() ([c26b5b7](https://github.com/battis/typescript-config/commit/c26b5b7a4b65ce5ff8cd3ab09e8aa6738fde4479))


### Bug Fixes

* deprecate Coerce ([3060632](https://github.com/battis/typescript-config/commit/306063272093426f8c910261dd8a65d6a5c31dbb))
* deprecate Constructor and related methods ([d01206e](https://github.com/battis/typescript-config/commit/d01206e5cfa283a5cc74fe830c27126253465086))
* deprecate getEnumValue in favor of normal TypeScript usage ([1516b04](https://github.com/battis/typescript-config/commit/1516b04279165c031d8b64312d6fb0860f565442))
* deprecate isError and CoerceError, preferring built-in Error.isError ([7f65938](https://github.com/battis/typescript-config/commit/7f659388a7ea8fabd208a1747ec184eb6803fdb9))
* deprecate Mixin ([b25266d](https://github.com/battis/typescript-config/commit/b25266d61cfb3c9d648997bc415a9dc539e37a83))
* deprecate Nullable, Optional, AssociativeArray, JSONPrimitiveTypes, Subset ([c3730d1](https://github.com/battis/typescript-config/commit/c3730d1e3797167c2d93e84abc916787dc406385))

## [0.7.9](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.8...typescript-tricks/0.7.9) (2026-03-07)


### Bug Fixes

* testing that FormData is not (really) a Record ([a32e806](https://github.com/battis/typescript-config/commit/a32e806669c9f0290c47ce21ffec0f2a7fd907c0))

## [0.7.8](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.7...typescript-tricks/0.7.8) (2026-03-06)


### Bug Fixes

* improve typechecking ([af6a06e](https://github.com/battis/typescript-config/commit/af6a06ede72238bdc046dfed0dafcb33fc177fcc))

## [0.7.7](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.6...typescript-tricks/0.7.7) (2026-02-10)


### Features

* isRecord<K,V>() ([fcc23b4](https://github.com/battis/typescript-config/commit/fcc23b49b0d0c2945d104f7dc88c1c902b582e0c))

## [0.7.6](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.5...typescript-tricks/0.7.6) (2026-01-04)


### Bug Fixes

* include null as possible JSONPrimitive ([6f2aa04](https://github.com/battis/typescript-config/commit/6f2aa043a1b201f54d975a81bdc256c5feeb6989))

## [0.7.5](https://github.com/battis/typescript-config/compare/typescript-tricks/0.7.4...typescript-tricks/0.7.5) (2025-11-11)


### Features

* tjjfvi's OneOf type ([bf3a78d](https://github.com/battis/typescript-config/commit/bf3a78d834079029e2aa2da5313bc8387f1239c5))

## 0.7.4

### Patch Changes

- 770c1ab: Licensing

## 0.7.3

### Patch Changes

- 5e67cc8: OptionalProperty

## 0.7.2

### Patch Changes

- 66ec81d: CoerceError without losing stack

## 0.7.1

### Patch Changes

- 1a87af4: npmignore fixed

## 0.7.0

### Minor Changes

- 837e093: ArrayElement<T>

## 0.6.1

### Patch Changes

- 51a7a9f: consistent caps

## 0.6.0

### Minor Changes

- 377d538: Coerce

## 0.5.6

### Patch Changes

- a5c8168: bump dependencies

## 0.5.5

### Patch Changes

- c4f3174: replace shx with del

  `del` (or, rather, `del-cli`) provides a safer, more-focused way of cleaning build directories.

## 0.5.4

### Patch Changes

- 56068c1: FormElements

## 0.5.3

### Patch Changes

- f97ced8: fiddling with dist

## 0.5.2

### Patch Changes

- 6730759: bump dependencies

## 0.5.1

### Patch Changes

- 28bf17c: repo moved to @battis/typescript-config monorepo
