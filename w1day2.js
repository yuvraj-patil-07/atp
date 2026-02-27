const employees = [
  { eno: 101, name: "Ravi", marks: [78, 82, 91] },
  { eno: 102, name: "Bhanu", marks: [65, 70, 68] },
  { eno: 103, name: "Sneha", marks: [88, 92, 95] },
  { eno: 104, name: "Kiran", marks: [55, 60, 58] },
  { eno: 105, name: "Anitha", marks: [90, 85, 87] }
];


// 1. Insert at 2nd position
employees.splice(1, 0, {eno: 106,name: "Arjun",marks: [80, 85, 88]});
console.log(employees);

// 2. Remove Kiran
const removeIndex = employees.findIndex(emp => emp.name === "Kiran");
if (removeIndex !== -1) {
  employees.splice(removeIndex, 1);
}
console.log(employees);

// 3. Update Sneha's last mark
const sneha = employees.find(emp => emp.name === "Sneha");
if (sneha) {
  sneha.marks[sneha.marks.length - 1] = 75;
}
console.log(employees);