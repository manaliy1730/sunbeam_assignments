let students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

//1.Display all student records
for (let key in students) {
    console.log(key, students[key]);
}

//2.Display only the name, email and course of each student using the map() method
let arr1 = students.map((val) => {
    return {
        namee: val.name,
        email: val.email,
        course: val.course
    };
});
console.log(arr1);

//3. Display all students enrolled in the MERN Stack course using the filter() method.
const arr2 = students.filter((students) => students.course === "MERN Stack")
console.log(arr2);

//4. Display all students who have scored more than 75 marks using the filter() method.
students.filter((students) => students.marks > 75).forEach((students) => console.log(students));

//5.Find the student whose ID is 3 using the find() method
const arr3 = students.find((students) => students.id === 3)
console.log(arr3);

//6. Sort students by their marks in descending order using the sort() method.
let arr4 = students.sort((a, b) => b.marks - a.marks);
console.log(arr4);


//7. Display the names of all students in uppercase using the map() method.
let arr5 = students.map((students) => students.name.toUpperCase())
console.log(arr5);