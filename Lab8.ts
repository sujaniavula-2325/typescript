//task1
// type Point = {
//     x: number;
//     y: number;
// };
// function printPoint(point: Point): void {
//     console.log(`Point coordinates: x = ${point.x}, y = ${point.y}`);
// }
// const p1: Point = { x: 10, y: 20 };
// printPoint(p1);

// Type Alias for Student
type Student = {
    name: string;
    age: number;
    course: string;
};

function printStudent(s: Student): void {
    console.log(`Name: ${s.name}, Age: ${s.age}, Course: ${s.course}`);
}
let student1: Student = {
    name: "Sujani",
    age: 20,
    course: "CSE"
};

printStudent(student1);
