import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>AIUB Course Registration</h1>

      <section className="card">
        <h2>Student Information</h2>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Completed Courses:</strong> {student.completed.join(", ")}</p>
      </section>

      <section className="card">
        <h2>Registration Rules</h2>
        <ol>
          <li>No duplicate — you cannot take a course you already registered.</li>
          <li>Prerequisite — you must have completed every prerequisite.</li>
          <li>Seat limit — each course has at most {MAX_SEATS} students.</li>
          <li>Credit limit — total registered credits must be ≤ {MAX_CREDITS}.</li>
        </ol>
      </section>

      <Link href="/registration/register" className="start-btn">
        Start Registration
      </Link>
    </div>
  );
}