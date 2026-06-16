const Student = require("../models/Student");
const fs = require("fs");
const path = require("path");

// Show All Students
exports.students = async (req, res) => {
    try {
        const students = await Student.find();
        res.render("students", { students });
    } catch (err) {
        console.log(err);
    }
};

// Add Page
exports.addPage = (req, res) => {
    res.render("addStudent");
};

// Save Student
exports.saveStudent = async (req, res) => {
    try {
        const { name, email, course, phone } = req.body;

        const exists = await Student.findOne({ email });

        if (exists) {
            return res.send("Email already exists");
        }

        await Student.create({
            name,
            email,
            course,
            phone,
            image: req.file ? req.file.filename : ""
        });

        res.redirect("/students");

    } catch (err) {
        console.log(err);
    }
};

// Edit Page
exports.editPage = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.send("Student not found");
        }

        res.render("editStudent", { student });

    } catch (err) {
        console.log(err);
    }
};

// Update Student
exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.send("Student not found");
        }

        let imageName = student.image;

        if (req.file) {

            if (student.image) {

                const oldImagePath = path.join(
                    __dirname,
                    "../public/uploads/images",
                    student.image
                );

                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }

            imageName = req.file.filename;
        }

        await Student.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                email: req.body.email,
                course: req.body.course,
                phone: req.body.phone,
                image: imageName
            }
        );

        res.redirect("/students");

    } catch (err) {
        console.log(err);
    }
};

// Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.redirect("/students");
        }

        if (student.image) {

            const imagePath = path.join(
                __dirname,
                "../public/uploads/images",
                student.image
            );

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Student.findByIdAndDelete(req.params.id);

        res.redirect("/students");

    } catch (err) {
        console.log(err);
    }
};

exports.viewStudent = async (req, res) => {
try {

    const student = await Student.findById(req.params.id);

    if (!student) {
        return res.send("Student Not Found");
    }

    res.render("viewStudent", { student });

} catch (error) {
    console.log(error);
    res.send("Error");
}

};
