"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  BarChart3,
  Settings,
  HelpCircle,
  Warehouse
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: Package
    },
    {
      name: "Categories",
      path: "/categories",
      icon: Tags
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: BarChart3
    }
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <Warehouse size={25} />
        <span>XEND</span>IFY
      </div>

      <p className="nav-label">MAIN MENU</p>

      <nav className="nav-links">
        {links.map((link) => {
          const Icon = link.icon;

          const active =
            link.path === "/"
              ? pathname === "/"
              : pathname.startsWith(link.path);

          return (
            <Link
              key={link.path}
              href={link.path}
              className={`nav-link ${active ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Link href="/settings" className="nav-link">
          <Settings size={19} />
          <span>Settings</span>
        </Link>

        <Link href="/help" className="nav-link">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </Link>
      </div>
    </aside>
  );
}
