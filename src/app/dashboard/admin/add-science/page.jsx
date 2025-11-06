import AddSciencePostForm from "@/components/Admin/AddSciencePostForm";

export default function AddSciencePostPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent dark:text-orange-400">
        Add a Science Post 🧪
      </h1>
      <AddSciencePostForm />
    </div>
  );
}
