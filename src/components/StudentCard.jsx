export default function StudentCard({ student }) {
  return (
    <div>
      <h2>name: {student.name} </h2>
      <p>age: {student.age} </p>
      <span>is a student? {`${student.isStudent}`}</span>
    </div>
  )
}
