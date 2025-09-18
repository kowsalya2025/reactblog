import Head from "next/head";

async function getBlogs() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store", // ensures SSR fresh fetch
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return res.json();
}

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>Blog Listing | SSR</title>
        <meta
          name="description"
          content="Server-side rendered blog listing with SEO meta tags"
        />
      </Head>

      {/* Fullscreen layout */}
      <main className="h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold mb-6">📰 Blog Listing (SSR)</h1>

        <div className="grid gap-4 max-w-2xl w-full">
          {blogs.slice(0, 6).map((blog) => (
            <article
              key={blog.id}
              className="bg-gray-800 p-4 rounded-2xl shadow-lg hover:bg-gray-700 transition"
            >
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-gray-300 mt-2">{blog.body}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
