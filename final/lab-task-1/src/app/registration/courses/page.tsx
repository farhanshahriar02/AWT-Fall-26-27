import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      <table className="course-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => {
            const slug = c.code.replace(" ", "-");
            return (
              <tr key={c.code}>
                <td>
                  <Link href={`/registration/courses/${slug}`}>{c.code}</Link>
                </td>
                <td>{c.name}</td>
                <td>{c.credits}</td>
                <td>{c.prereq.length === 0 ? "None" : c.prereq.join(", ")}</td>
                <td>
                  {c.enrolled}/{MAX_SEATS} —{" "}
                  {c.enrolled >= MAX_SEATS
                    ? "FULL"
                    : `${MAX_SEATS - c.enrolled} seats left`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}