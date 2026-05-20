import {
  addStudentRecord,
  deleteStudentRecord,
  getStudentById,
  getStudents,
  updateStudentRecord,
} from "../data/students.js";

export const showHomePage = (req, res) => {
  res.render("index", {
    title: "Home Page",
  });
};

export const showStudentsPage = (req, res) => {
  res.render("students", {
    title: "List of Students",
    students: getStudents(),
    message: req.query.message || "",
  });
};

export const showAboutPage = (req, res) => {
  res.render("about", {
    title: "About Us",
  });
};

export const showContactPage = (req, res) => {
  res.render("contact", {
    title: "Contact Us",
  });
};

export const showAddForm = (req, res) => {
  res.render("add", {
    title: "Add Student",
  });
};

export const saveStudent = (req, res) => {
  const { name, course, marks } = req.body;

  if (!name || !course || !marks) {
    return res.status(400).send("All fields are required.");
  }

  addStudentRecord({ name, course, marks });
  return res.render("students", {
    title: "List of Students",
    students: getStudents(),
    message: "Student added successfully",
  });
};

export const showEditForm = (req, res) => {
  const studentId = Number(req.params.id);
  const student = getStudentById(studentId);

  if (!student) {
    return res.status(404).send("Student not found");
  }

  return res.render("edit", {
    title: "Edit Student",
    student,
  });
};

export const updateStudent = (req, res) => {
  const studentId = Number(req.params.id);
  const { name, course, marks } = req.body;

  if (!name || !course || !marks) {
    return res.status(400).send("All fields are required.");
  }

  const updatedStudent = updateStudentRecord(studentId, {
    name,
    course,
    marks,
  });

  if (!updatedStudent) {
    return res.status(404).send("Student not found");
  }

  return res.render("students", {
    title: "List of Students",
    students: getStudents(),
    message: "Student updated successfully",
  });
};

export const deleteStudent = (req, res) => {
  const studentId = Number(req.params.id);
  const isDeleted = deleteStudentRecord(studentId);

  if (!isDeleted) {
    return res.status(404).send("Student not found");
  }

  return res.render("students", {
    title: "List of Students",
    students: getStudents(),
    message: "Student deleted successfully",
  });
};
