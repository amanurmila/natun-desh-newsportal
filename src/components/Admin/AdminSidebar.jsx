"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Grid,
  Upload,
  Save,
  ScissorsLineDashed,
  Apple,
  Banana,
} from "lucide-react";
import { cn } from "@/lib/utils";

const routes = [
  { name: "Add News", href: "/dashboard/admin", icon: Upload },
  {
    name: "Add Science Post",
    href: "/dashboard/admin/add-science",
    icon: ScissorsLineDashed,
  },
  { name: "Manage News", href: "/dashboard/admin/manage-news", icon: Grid },
  {
    name: "Manage Science Post",
    href: "/dashboard/admin/manage-science-post",
    icon: Apple,
  },
  { name: "Saved News", href: "/dashboard/admin/saved-news", icon: Save },
  {
    name: "Saved Science",
    href: "/dashboard/admin/saved-science",
    icon: Banana,
  },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="rounded-2xl shadow-md p-4 md:sticky top-4 h-fit">
      <h2 className="text-xl font-semibold mb-4">Admin Routes</h2>
      <ul className="space-y-2">
        {routes.map(({ name, href, icon: Icon }) => (
          <li key={name}>
            <Link
              href={href}
              className={cn(
                "flex items-center space-x-2 p-3 rounded-xl transition-all",
                pathname === href
                  ? "bg-orange-200 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent font-semibold"
                  : "hover:bg-gray-700"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
