"use client";
import { useState, useEffect } from "react";
import "./basic.css";

// Componet and JSX

function Header(){
return <h1>Welcome to React World</h1>;
}

// Props

function CourseCard({
  name,
  students,
  onIncrement,
}: {
  name: String;
  students: number;
  onIncrement: () => void;
}){
  return (
  <div>
  <h3> {name}</h3>
  <p>{students} students</p>
  {students >= 40 && <p> Popular Course</p>}
 
  <button onClick={onIncrement}>+1 student</button>
  </div>
  );
}

// State + Event and Effect

function Counter(){
  const [count,setCount] = useState(0);

  useEffect(()=>{
    document.title = "Count"+count;
  },[count] );

  return(
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={()=>setCount(count+1)}>+1</button>
      <button onClick={()=>setCount(count-1)}>-1</button>
      <button onClick={()=>setCount(0)}>Reset</button>
      <p>{count >=0 ? "Positive": "Negative"}</p>
    </div>
  );
}

function CourseList(){

  const [course,setCourse] = useState([
    {id:1,name:"AWT",student:40},
    {id:2,name:"WT",student:39},
  ]);

  const [newName, setName] = useState("");
  const [show,setShow]=useState(true);

  function addCourse(){
    if (newName==="")return;

    setCourse([...course,{id:Date.now(),name:newName,student:0}]);
    setName("");
  }

  //  Challenge 1: only that course's student count goes up
  function incrementStudent(id: number){
    setCourse(course.map((c) =>
      c.id === id ? { ...c, student: c.student + 1 } : c
    ));
  }

return (
  <div>
  <h2> Courses({course.length})</h2>
  <input value={newName} onChange={(e)=>setName(e.target.value)}
  placeholder="New Course Name"
  />
  <button onClick={addCourse}>Add</button>
  <button onClick={()=>setShow(!show)}>{show? "Hide": "Show"}</button>
  {show && course.map((c) => (
    <CourseCard
      key={c.id}
      name={c.name}
      students={c.student}
      onIncrement={() => incrementStudent(c.id)}
    />
  ))}
  </div>
)
};

export default function ReactBasicPage(){
  return (
    <main>
      <Header/>
      <Counter/>
      <CourseList/>
    </main>
  );
}