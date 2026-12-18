// Student Management System - Assignment 5
// Student data from the assignment PDF.
const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true
  }
];

// Helper function to display a list of results safely.
function displayList(elementId, items, formatter) {
  const resultElement = document.getElementById(elementId);

  if (items.length === 0) {
    resultElement.innerHTML = '<p class="hint">No matching records found.</p>';
    return;
  }

  const list = document.createElement("ul");
  list.className = "result-list";

  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = formatter(item);
    list.appendChild(listItem);
  });

  resultElement.replaceChildren(list);
}

// Operation 1: Display all student records.
function displayAllStudents() {
  const tableBody = document.getElementById("studentsTable");

  students.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td><strong>${student.name}</strong></td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>${student.marks}</td>
      <td>${student.city}</td>
      <td><span class="status ${student.isActive ? "" : "inactive"}">${student.isActive ? "Active" : "Inactive"}</span></td>
    `;
    tableBody.appendChild(row);
  });

  document.getElementById("recordCount").textContent = `${students.length} records`;
  document.getElementById("totalStudents").textContent = students.length;
  document.getElementById("activeStudents").textContent =
    students.filter((student) => student.isActive).length;
  const average = students.reduce((total, student) => total + student.marks, 0) / students.length;
  document.getElementById("averageMarks").textContent = average.toFixed(1);
}

// Operation 2: Display name, email and course using map().
document.getElementById("showBasic").addEventListener("click", () => {
  const studentDetails = students.map((student) => ({
    name: student.name,
    email: student.email,
    course: student.course
  }));

  displayList("basicResult", studentDetails, (student) =>
    `<strong>${student.name}</strong><br><span>${student.email} · ${student.course}</span>`
  );
});

// Operation 3: Display MERN Stack students using filter().
document.getElementById("showMern").addEventListener("click", () => {
  const mernStudents = students.filter((student) => student.course === "MERN Stack");

  displayList("mernResult", mernStudents, (student) =>
    `<strong>${student.name}</strong><br><span>${student.course} · ${student.city}</span>`
  );
});

// Operation 4: Display students who scored more than 75 using filter().
document.getElementById("showAbove75").addEventListener("click", () => {
  const highScorers = students.filter((student) => student.marks > 75);

  displayList("above75Result", highScorers, (student) =>
    `<strong>${student.name}</strong><br><span>${student.marks} marks · ${student.course}</span>`
  );
});

// Operation 5: Find the student with ID 3 using find().
document.getElementById("findStudent").addEventListener("click", () => {
  const foundStudent = students.find((student) => student.id === 3);

  if (foundStudent) {
    displayList("findResult", [foundStudent], (student) =>
      `<strong>${student.name}</strong><br><span>ID: ${student.id} · ${student.email} · ${student.course} · ${student.marks} marks</span>`
    );
  }
});

// Operation 6: Sort students by marks in descending order using sort().
// A copied array is sorted so the original student data remains unchanged.
document.getElementById("sortStudents").addEventListener("click", () => {
  const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);

  displayList("sortResult", sortedStudents, (student, index) =>
    `<strong>${student.name}</strong><br><span>${student.marks} marks</span>`
  );
});

// Operation 7: Display all student names in uppercase using map().
document.getElementById("uppercaseNames").addEventListener("click", () => {
  const uppercaseNames = students.map((student) => student.name.toUpperCase());

  displayList("uppercaseResult", uppercaseNames, (name) =>
    `<strong>${name}</strong>`
  );
});

// Load operation 1 when the page opens.
displayAllStudents();
