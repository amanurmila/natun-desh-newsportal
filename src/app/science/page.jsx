import SciencePostList from "@/components/Admin/SciencePostList";


export default function SciencePage() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">Latest Science Posts</h1>
      <SciencePostList />
    </main>
  );
}
