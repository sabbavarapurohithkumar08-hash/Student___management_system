const express = require('express');
const router = express.Router();

let students = [];
let nextId = 1;

// POST - Add student
router.post('/', (req, res) => {
    const { name, course, email } = req.body;

    const student = {
        id: nextId++,
        name,
        course,
        email
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// GET - All students
router.get('/', (req, res) => {
    res.json(students);
});

// GET - Student by ID
router.get('/:id', (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// PUT - Update student
router.put('/:id', (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    Object.assign(student, req.body);

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Delete student
router.delete('/:id', (req, res) => {
    const index = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

module.exports = router;