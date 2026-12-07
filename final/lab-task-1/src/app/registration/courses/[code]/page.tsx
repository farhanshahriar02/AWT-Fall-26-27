import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) notFound();

  const missing = course.prereq.find(
    (p) => !student.completed.includes(p)
  );
  const eligible = !missing;

  return (
    <div>
      <h1>
        {course.code} — {course.name}
      </h1>

      <div className="card">
        <p><strong>Credits:</strong> {course.credits}</p>
        <p>
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
        </p>
        <p>
          <strong>Seats:</strong> {course.enrolled}/{MAX_SEATS}
        </p>
      </div>

      {eligible ? (
        <p style={{ color: "green", fontWeight: 600 }}>Eligible</p>
      ) : (
        <p style={{ color: "red", fontWeight: 600 }}>
          Not eligible: missing {missing}
        </p>
      )}

      <Link href="/registration/courses">← Back to Courses</Link>
    </div>
  );
}