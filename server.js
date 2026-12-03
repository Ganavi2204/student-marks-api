const express = require("express");

const app = express();
const PORT = 3000;

// Student data will go here

const students = [
    {
        id: 1, name: "Aarav", branch: "CSE",
        marks: { maths: 88, physics: 76, programming: 92 },
        hobbies: ["chess", "cycling"]
    },
    {
        id: 2, name: "Diya", branch: "ECE",
        marks: { maths: 72, physics: 81, programming: 65 },
        hobbies: ["painting", "reading"]
    },
    {
        id: 3, name: "Rohan", branch: "CSE",
        marks: { maths: 55, physics: 48, programming: 70 },
        hobbies: ["football", "gaming"]
    },
    {
        id: 4, name: "Sneha", branch: "MECH",
        marks: { maths: 91, physics: 84, programming: 78 },
        hobbies: ["badminton", "music"]
    },
    {
        id: 5, name: "Karthik", branch: "ECE",
        marks: { maths: 67, physics: 59, programming: 74 },
        hobbies: ["photography"]
    },
    {
        id: 6, name: "Meera", branch: "CSE",
        marks: { maths: 95, physics: 89, programming: 97 },
        hobbies: ["coding", "trekking", "reading"]
    },
    {
        id: 7, name: "Vikram", branch: "MECH",
        marks: { maths: 45, physics: 62, programming: 51 },
        hobbies: ["cricket", "gaming"]
    },
    {
        id: 8, name: "Ananya", branch: "META",
        marks: { maths: 78, physics: 85, programming: 69 },
        hobbies: ["dancing", "baking"]
    },
    {
        id: 9, name: "Imran", branch: "ECE",
        marks: { maths: 83, physics: 70, programming: 88 },
        hobbies: ["guitar", "cycling"]
    },
    {
        id: 10, name: "Tanvi", branch: "META",
        marks: { maths: 60, physics: 0, programming: 72 },
        hobbies: []
    }
];


// Task 1: studentAverage()
function studentAverage(student) {
    const marks = Object.values(student.marks);

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    return total / marks.length;
}


// Task 2: classAverage()

function classAverage(students) {
    const total = students.reduce((sum, student) => {
        return sum + studentAverage(student);
    }, 0);

    return total / students.length;
}


// Task 3: API routes
            // Route 1: Get all students
            app.get("/students", (req, res) => {
                const branch = req.query.branch;
                let filteredStudents = students;

                if (branch) {
                    filteredStudents = students.filter(student => student.branch === branch);
                }

                const result = filteredStudents.map(student => ({
                    name: student.name,
                    average: Number(studentAverage(student).toFixed(2))
                }));

                res.json(result);
            });
            app.get("/students/top", (req, res) => {
                const topStudent = students.reduce((top, student) => {
                    return studentAverage(student) > studentAverage(top)
                        ? student
                        : top;
                });

                res.json({
                    name: topStudent.name,
                    average: Number(studentAverage(topStudent).toFixed(2))
                });
            });
            // Route 2: Get one student
            app.get("/students/:id", (req, res) => {

                const id = Number(req.params.id);

                const student = students[id - 1];

                if (!student || !Number.isInteger(id) || id < 1) {
                    return res.status(404).json({
                        error: "Student not found"
                    });
                }

                res.json({
                    name: student.name,
                    average: Number(studentAverage(student).toFixed(2))
                });
            });
            // Route 3: Get class statistics
            app.get("/stats", (req, res) => {

                res.json({
                    classAverage: Number(classAverage(students).toFixed(2))
                });

            });

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
 
