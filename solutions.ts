//Problem 1:

function filterEvenNumbers(arr: number[]): number[] {
  const evenNumbers = arr.filter((num) => num % 2 === 0);
  return evenNumbers;
}

// const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
// console.log(evenNumbers);

//Problem 2:

function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

// const reversedString = reverseString("typescript");
// console.log(reversedString);

//Problem 3:

function checkType(value: string | number): string {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
}

// const result = checkType(42);
// console.log(result);

//Problem 4:

function getProperty<X, Y extends keyof X>(obj: X, property: Y): X[Y] {
  return obj[property];
}

// const user = { id: 1, name: "John", age: 30 };
// const userName = getProperty(user, "name");
// console.log(userName);

//Problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: true,
  };
}

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
// const updatedBook = toggleReadStatus(myBook);
// console.log(updatedBook);

//Problem 6:

class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
}

class Student extends Person {
  constructor(
    name: string,
    age: number,
    public grade: string,
  ) {
    super(name, age);
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// const student = new Student("Alice", 20, "A");
// const details = student.getDetails();
// console.log(details);

//Problem 7:

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((num) => arr2.includes(num));
}

// const intersection = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
// console.log(intersection);
