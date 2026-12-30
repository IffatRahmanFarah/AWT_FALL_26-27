import { redirect } from "next/navigation";

// Opening http://localhost:3000 goes straight to the Course Manager page
export default function Home() {
  redirect("/course-manager");
}
