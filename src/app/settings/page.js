
import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import { User, Bell, Shield, Database } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Header
          title="Settings"
          subtitle="Manage your inventory system preferences"
        />

        <div className="settings-grid">
          <section className="settings-card">
            <User size={22} />
            <h3>Profile Settings</h3>
            <p>Manage your account information.</p>
            <label>Full Name</label>
            <input type="text" defaultValue="Admin User" />
            <label>Email Address</label>
            <input type="email" defaultValue="admin@example.com" />
            <button>Save Changes</button>
          </section>

          <section className="settings-card">
            <Bell size={22} />
            <h3>Notifications</h3>
            <p>Manage system notifications.</p>
            <label>
              <input type="checkbox" defaultChecked />
              Low stock notifications
            </label>
            <label>
              <input type="checkbox" defaultChecked />
              New product notifications
            </label>
          </section>

          <section className="settings-card">
            <Shield size={22} />
            <h3>Security</h3>
            <p>Manage your account security.</p>
            <label>Current Password</label>
            <input type="password" placeholder="Enter current password" />
            <label>New Password</label>
            <input type="password" placeholder="Enter new password" />
            <button>Update Password</button>
          </section>

          <section className="settings-card">
            <Database size={22} />
            <h3>System Information</h3>
            <p>Inventory Management System</p>
            <p>Version: 1.0.0</p>
            <p>Status: Frontend Development</p>
          </section>
        </div>
      </main>
    </div>
  );
}
