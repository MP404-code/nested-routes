import Link from "next/link";

export default function BlogPage() {
  const posts = ["post-1", "post-2", "post-3"];

  return (
    <div>
      <p>This is the blog page</p>
      <ul className="mt-2 list-disc pl-4">
        {posts.map((post) => (
          <li key={post}>
            <Link href={`/blog/${post}`}>{post}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
