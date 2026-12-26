import logo from './logo.svg';
import './App.css';
import One from './Components/One';
import Two from './Components/Two';
// import Four from './Components/Four';

// function App() {
//   return (
//     <>
//     {/* <One name="shiva Renjini" dep="ECE" cgpa={8.4}/> */}
//     {/* <Two/> */}
//     {/* <Four/> */}
//     </>
//   );
// }

// export default App;


// import React from 'react'
// import Three from './Components/Three'
// import './App.css'

// function App() {

//   const Array = [
//     {
//       name: "React JS",
//       trainer: "John",
//       duration: "3 Months"
//     },
//     {
//       name: "Python",
//       trainer: "David",
//       duration: "4 Months"
//     },
//     {
//       name: "JavaScript",
//       trainer: "Alex",
//       duration: "2 Months"
//     },
//     {
//       name: "HTML & CSS",
//       trainer: "Sarah",
//       duration: "1 Month"
//     },
//     {
//       name: "Node JS",
//       trainer: "Michael",
//       duration: "3 Months"
//     },
//     {
//       name: "SQL",
//       trainer: "Priya",
//       duration: "2 Months"
//     }
//   ]

//   return (
//     <div>

//       <h1>Course Dashboard</h1>

//       <div className="course-container">

//         <Three
//           name={Array[0].name}
//           trainer={Array[0].trainer}
//           duration={Array[0].duration}
//         />

//         <Three
//           name={Array[1].name}
//           trainer={Array[1].trainer}
//           duration={Array[1].duration}
//         />

//         <Three
//           name={Array[2].name}
//           trainer={Array[2].trainer}
//           duration={Array[2].duration}
//         />

//         <Three
//           name={Array[3].name}
//           trainer={Array[3].trainer}
//           duration={Array[3].duration}
//         />

//         <Three
//           name={Array[4].name}
//           trainer={Array[4].trainer}
//           duration={Array[4].duration}
//         />

//         <Three
//           name={Array[5].name}
//           trainer={Array[5].trainer}
//           duration={Array[5].duration}
//         />

//       </div>

//     </div>
//   )
// }

// export default App


import React, {useState} from 'react'
import dataContext from './Components/CreateContext';
import Five from './Components/Five';

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <div>
      <dataContext.Provider value={{name, setName, email, setEmail}}>
        <Five/>
      </dataContext.Provider>
      
    </div>
  )
}

export default App
