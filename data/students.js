let students = [
  { id: 1, name: "Ankit", course: "MCA", marks: 88 },
  { id: 2, name: "Riya", course: "BCA", marks: 92 },
];

export const getStudents = () => students;

export const getStudentById = (id) =>
  students.find((student) => student.id === id);

export const addStudentRecord = ({ name, course, marks }) => {
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    marks: Number(marks),
  };

  students.push(newStudent);
  return newStudent;
};

export const updateStudentRecord = (id, { name, course, marks }) => {
  const student = getStudentById(id);

  if (!student) {
    return null;
  }

  student.name = name;
  student.course = course;
  student.marks = Number(marks);

  return student;
};

export const deleteStudentRecord = (id) => {
  const student = getStudentById(id);

  if (!student) {
    return false;
  }

  students = students.filter((item) => item.id !== id);
  return true;
};
