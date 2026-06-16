const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const studentController = require("../controllers/studentController");

router.get("/", (req, res) => {
res.render("home");
});

router.get("/students", studentController.students);

router.get("/add-student", studentController.addPage);

router.post(
"/save-student",
upload.single("image"),
studentController.saveStudent
);

router.get("/edit/:id", studentController.editPage);

router.post(
"/update/:id",
upload.single("image"),
studentController.updateStudent
);

router.get("/delete/:id", studentController.deleteStudent);

router.get("/view/:id", studentController.viewStudent);

module.exports = router;
