//Problem 1:

function filterEvenNumbers(arr: number[]): number[] {
  let evenArray: number[] = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenArray.push(arr[i]);
    }
  }

  return evenArray;
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5]));

//Problem 2:

function reverseString(str: string): string {
  let newReverseString = "";

  for (let j = str.length - 1; j >= 0; j--) {
    newReverseString += str[j];
  }

  return newReverseString;
}

console.log(reverseString("typescript"));

//Problem 3:

type StringOrNumber = string | number;

function checkType(input: StringOrNumber): String {
  if (typeof input === "number") return "Number";
  else return "String";
}

console.log(checkType("Hello"));
console.log(checkType(42));

//Problem 4:

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: 1,
  name: "John Doe",
  age: 21,
};

console.log(getProperty(user, "name"));

//Problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface ReadBook extends Book {
  isRead: boolean;
}

function toggleReadStatus(book: Book): ReadBook {
  return {
    ...book,
    isRead: true,
  };
}

const myBook: Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

console.log(toggleReadStatus(myBook));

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
    return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}";`;
  }
}

const student = new Student("Alice", 20, "A");
console.log(student.getDetails());

//Problem 7:

function getIntersection(arr1: number[], arr2: number[]): number[] {
  const set1 = new Set(arr1);

  return arr2.filter((item) => set1.has(item));
}

const result = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(result);
