# Why `any` is Dangerous and Why `unknown` is the Safer Choice in TypeScript

## Introduction

TypeScript is designed to make JavaScript safer by adding static typing. However, not all types provide the same level of safety. Two commonly discussed types are `any` and `unknown`.

Although both can hold any kind of value, they behave very differently. The `any` type disables TypeScript’s safety system, while `unknown` forces developers to perform proper type checking before using a value.

Understanding the difference between these two types is important for writing reliable and maintainable TypeScript applications.

---

# The Problem with `any`

The `any` type tells TypeScript:

> “Trust me, I know what I’m doing.”

Once a variable is declared as `any`, TypeScript stops checking it completely.

## Example of `any`

```ts
let value: any = "Hello";

value.toUpperCase();
value.notExistingMethod();
```

TypeScript will not show any errors, even though `notExistingMethod()` does not exist.

This is why `any` is called a:

# “Type Safety Hole”

Because it removes all protection provided by TypeScript.

---

# Why `unknown` is Safer

The `unknown` type can also store any value, but unlike `any`, it does not allow unsafe operations directly.

TypeScript forces developers to verify the type before using the value.

## Example of `unknown`

```ts
let value: unknown = "Hello";

value.toUpperCase();
```

This will produce an error because TypeScript does not yet know whether `value` is a string.

---

# Type Narrowing

To safely use an `unknown` value, we must first check its type. This process is called:

# Type Narrowing

Type narrowing means reducing a broad type into a more specific type.

## Example

```ts
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

Inside the `if` block, TypeScript now understands that `value` is a string.

---

# Common Type Guards

TypeScript provides several ways to narrow types.

## Using `typeof`

```ts
if (typeof value === "number") {
  console.log(value.toFixed(2));
}
```

## Using `instanceof`

```ts
if (date instanceof Date) {
  console.log(date.getFullYear());
}
```

## Using Custom Checks

```ts
if (Array.isArray(data)) {
  console.log(data.length);
}
```

---

# Comparing `any` and `unknown`

| Feature                           | `any` | `unknown` |
| --------------------------------- | ----- | --------- |
| Allows any value                  | Yes   | Yes       |
| Type safety                       | No    | Yes       |
| Requires type checking            | No    | Yes       |
| Recommended for safe applications | No    | Yes       |

---

# When Should You Use `unknown`?

The `unknown` type is useful when handling unpredictable data such as:

- API responses
- User input
- Third-party libraries
- Dynamic JSON data

It helps prevent runtime errors by forcing developers to validate data before use.

---

# Conclusion

Although `any` may seem convenient, it disables TypeScript’s main advantage: type safety. This can lead to hidden bugs and unstable applications.

The `unknown` type is a much safer alternative because it requires proper type checking through type narrowing before values can be used.

For scalable and maintainable TypeScript projects, `unknown` is generally the better choice.
