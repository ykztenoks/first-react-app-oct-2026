// export default function Homepage(props) {
//   console.log("HERE IS PROPS", props.students)
//   return (
//     <div className="homepage">
//       <h1>Welcome to our amazing first page</h1>
//       <p>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
//         commodi accusantium ipsam distinctio voluptates maxime vero, impedit
//         laudantium eum saepe magnam voluptatum quaerat vel deserunt hic maiores
//         earum voluptas esse!
//       </p>

//       <div>
//         <h2>name: {props.students[0].name} </h2>
//         <p>age: {props.students[0].age} </p>
//         <span>is a student? {`${props.students[0].isStudent}`}</span>
//       </div>
//       <div>
//         <h2>name: {props.students[1].name} </h2>
//         <p>age: {props.students[1].age} </p>
//         <span>is a student? {`${props.students[1].isStudent}`}</span>
//       </div>
//       <div>
//         <h2>name: {props.students[2].name} </h2>
//         <p>age: {props.students[2].age} </p>
//         <span>is a student? {`${props.students[2].isStudent}`}</span>
//       </div>
//       <div>
//         <h2>name: {props.students[3].name} </h2>
//         <p>age: {props.students[3].age} </p>
//         <span>is a student? {`${props.students[3].isStudent}`}</span>
//       </div>
//     </div>
//   )
// }

import StudentCard from "./StudentCard"

export default function Homepage({ students }) {
  console.log("HERE IS PROPS", students)
  return (
    <div className="homepage">
      <h1>Welcome to our amazing first page</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
        commodi accusantium ipsam distinctio voluptates maxime vero, impedit
        laudantium eum saepe magnam voluptatum quaerat vel deserunt hic maiores
        earum voluptas esse!
      </p>

      {students.map((student) => (
        <StudentCard student={student} />
      ))}
    </div>
  )
}
