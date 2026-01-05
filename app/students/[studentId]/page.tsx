
export default async function StudentDetails({ params }: { params: Promise<{ studentId: string }> }) {
  const students = [
    { id: "FA23_BCS_012", name: "Ayesha", semester: 3, cgpa: 3.4 },
    { id: "FA23-BCS-018", name: "Umer", semester: 5, cgpa: 3.1 },
    { id: "FA23-BCS-025", name: "Hina", semester: 1, cgpa: 3.8 },
  ];
  const { studentId } = await params;
  console.log("studentId param:", studentId);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return <h1>Student not found</h1>;
  }

  return (
    <div>
      <h1>{student.name}</h1>
      <p>Program: BS Computer Science</p>
      <p>Semester: {student.semester}</p>
      <p>CGPA: {student.cgpa}</p>
    </div>
  );
}