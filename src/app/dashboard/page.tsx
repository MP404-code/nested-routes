import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <p>This is the dashboard page</p>
      <Link className="underline" href="/dashboard/settings">
        Go to settings
      </Link>
    </div>
  );
}
