"use client";
import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

type Message =
  | { type: "success" | "error"; text: string }
  | null;


function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled}/{MAX_SEATS}
        {course.enrolled >= MAX_SEATS && " (FULL)"}
      </td>
      <td>
        <button onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}


function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (code: string) => void;
}) {
  const totalCredits = registered.reduce((s, c) => s + c.credits, 0);

  return (
    <div className="card">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              {c.code} — {c.name} ({c.credits} cr){" "}
              <button onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p>
        <strong>Total credits:</strong> {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}


export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(
    initialCourses.map((c) => ({ ...c }))
  );
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((s, c) => s + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    
    if (registered.some((r) => r.code === code)) {
      setMessage({
        type: "error",
        text: `You have already taken ${course.code}.`,
      });
      return;
    }

    
    const missing = course.prereq.find(
      (p) => !student.completed.includes(p)
    );
    if (missing) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
      });
      return;
    }

    
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        type: "error",
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
      });
      return;
    }

    
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setRegistered([...registered, course]);
    setMessage({
      type: "success",
      text: `${course.code} registered successfully.`,
    });
  }

  function handleDrop(code: string) {
    const dropped = registered.find((r) => r.code === code);
    if (!dropped) return;

    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code
          ? { ...c, enrolled: Math.max(0, c.enrolled - 1) }
          : c
      )
    );
    setMessage({
      type: "success",
      text: `${dropped.code} dropped successfully.`,
    });
  }

  return (
    <div>
      <h1>Register for Courses</h1>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      <RegisteredList registered={registered} onDrop={handleDrop} />

      <h2>Offered Courses</h2>
      <table className="course-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
    </div>
  );
}