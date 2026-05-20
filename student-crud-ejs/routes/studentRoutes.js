import express from "express";

import {
    homePage,
    aboutPage,
    contactPage,
    showAddForm,
    addStudent,
    showEditForm,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", homePage);

router.get("/about", aboutPage);

router.get("/contact", contactPage);

router.get("/students/add", showAddForm);

router.post("/students/save", addStudent);

router.get("/students/edit/:id", showEditForm);

router.post("/students/update/:id", updateStudent);

router.get("/students/delete/:id", deleteStudent);

export default router;