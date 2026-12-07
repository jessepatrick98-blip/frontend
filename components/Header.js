
"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

export default function Header({ title = "Dashboard", subtitle = "Welcome back! Here's what's happening with your inventory." }) {
  return (
    <header className="topbar">
      <div className="page-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">
        <button className="icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="profile-avatar">A</div>

        <ChevronDown size={16} color="#87928d" />
      </div>
    </header>
  );
}
