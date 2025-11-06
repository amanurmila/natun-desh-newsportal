import ManageNews from "@/components/Admin/ManageNews";

export default async function ManageNewsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_WEBSITE_URL}/api/news`, {
    cache: "no-store",
  });
  const news = await res.json();

  const categoriesSet = new Set(news.map((n) => n.category));
  const categories = ["All", ...Array.from(categoriesSet)];

  return (
    <main className="container mx-auto py-10 px-4">
      <ManageNews news={news} categories={categories} />
    </main>
  );
}
