import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>{course.code} - {course.name}</h1>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>Seats: {course.enrolled} / {MAX_SEATS}</p>
      <p>
        {missing ? (
          <span className="error">Not eligible: missing {missing}</span>
        ) : (
          <span className="success">Eligible</span>
        )}
      </p>
    </div>
  );
}
