import express from "express";
import {
  deleteStudent,
  saveStudent,
  showAboutPage,
  showAddForm,
  showContactPage,
  showEditForm,
  showHomePage,
  showStudentsPage,
  updateStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", showHomePage);
router.get("/home", showHomePage);
router.get("/about", showAboutPage);
router.get("/contact", showContactPage);
router.get("/students", showStudentsPage);
router.get("/students/add", showAddForm);
router.post("/students/save", saveStudent);
router.get("/students/edit/:id", showEditForm);
router.post("/students/update/:id", updateStudent);
router.get("/students/delete/:id", deleteStudent);

export { router };
