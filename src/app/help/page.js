
import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import { BookOpen, Package, BarChart3, MessageCircle, CircleHelp } from "lucide-react";

const helpItems = [
  {
    icon: Package,
    title: "Managing Products",
    description: "Learn how to add, update, search and manage inventory products."
  },
  {
    icon: BarChart3,
    title: "Understanding Analytics",
    description: "Understand your inventory statistics and performance reports."
  },
  {
    icon: BookOpen,
    title: "Managing Categories",
    description: "Learn how to organize products into different categories."
  },
  {
    icon: MessageCircle,
    title: "Contact Support",
    description: "Get assistance when you experience problems using the system."
  }
];

export default function HelpPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Header
          title="Help & Support"
          subtitle="Find answers and learn how to use your inventory system"
        />

        <section className="help-welcome">
          <CircleHelp size={35} />
          <h2>How can we help you?</h2>
          <p>Explore the guides below to learn how to use the system.</p>
        </section>

        <div className="help-grid">
          {helpItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="help-card" key={index}>
                <Icon size={25} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
