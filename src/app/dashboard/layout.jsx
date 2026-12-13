"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  CheckCircle,
  Clock,
  Home,
  Menu,
  X,
  LogOut,
  RefreshCw,
  Truck,
  XCircle,
  LayoutList,
  Package2,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { motion } from "framer-motion";
import Loader from "@/components/Loader";

function DashboardLayoutContent({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        router.push("/login");
        router.refresh();
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard size={20} />,
      section: null,
    },
    {
      section: "Order Management",
      items: [
        {
          name: "All Orders",
          href: "/dashboard/all-orders",
          icon: <Package2 size={20} />,
        },
        {
          name: "Pending",
          href: "/dashboard/all-orders?status=pending",
          icon: <Clock size={20} />,
        },
        {
          name: "Confirmed",
          href: "/dashboard/all-orders?status=confirmed",
          icon: <CheckCircle size={20} />,
        },
        {
          name: "Processing",
          href: "/dashboard/all-orders?status=processing",
          icon: <RefreshCw size={20} />,
        },
        {
          name: "Shipped",
          href: "/dashboard/all-orders?status=shipped",
          icon: <Truck size={20} />,
        },
        {
          name: "Delivered",
          href: "/dashboard/all-orders?status=delivered",
          icon: <CheckCircle size={20} />,
        },
        {
          name: "Cancelled",
          href: "/dashboard/all-orders?status=cancelled",
          icon: <XCircle size={20} />,
        },
        {
          name: "Completed Orders",
          href: "/dashboard/completed",
          icon: <CheckCircle size={20} />,
        },
      ],
    },
    {
      section: "Products Management",
      items: [
        {
          name: "Products",
          href: "/dashboard/products",
          icon: <ShoppingBag size={20} />,
        },
        {
          name: "Categories",
          href: "/dashboard/categories",
          icon: <Tag size={20} />,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex flex-col cursor-pointer group transition-all duration-300"
            >
              {/* Main text */}
              <span className="text-2xl font-extrabold text-gray-900 group-hover:text-green-600 transition-colors duration-300 tracking-wide">
                Dashboard
              </span>

              {/* Subtext */}
              <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors duration-300 uppercase tracking-wider">
                Vaizanas Organic
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-600 hover:bg-gray-100 rounded-lg p-1 transition active:scale-95"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {menuItems.map((item, index) => {
            // If it's a single menu item (Dashboard)
            if (item.href) {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              );
            }

            // If it's a section with items
            if (item.section && item.items) {
              return (
                <div key={item.section} className="space-y-2">
                  <h3 className="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    {item.section}
                  </h3>
                  {item.items.map((menuItem) => {
                    let isActive = pathname === menuItem.href;

                    // For all-orders page, check query parameters
                    if (pathname === "/dashboard/all-orders") {
                      const currentStatus = searchParams?.get("status");
                      if (menuItem.href.includes("status=")) {
                        const itemStatus = menuItem.href.split("status=")[1];
                        isActive = currentStatus === itemStatus;
                      } else if (menuItem.href === "/dashboard/all-orders") {
                        isActive = !currentStatus || currentStatus === "all";
                      }
                    }

                    return (
                      <Link
                        key={menuItem.href}
                        href={menuItem.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${
                          isActive
                            ? "bg-green-600 text-white shadow-md"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {menuItem.icon}
                        <span>{menuItem.name}</span>
                      </Link>
                    );
                  })}
                </div>
              );
            }

            return null;
          })}
        </nav>

        {/* Bottom Buttons - Fixed at Bottom */}
        <div className="p-4 border-t border-gray-200 space-y-2 flex-shrink-0 bg-white">
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition w-full"
          >
            <Home size={20} />
            <span>Home</span>
          </Link>

          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50 active:scale-95"
          >
            <LogOut size={20} />
            <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-30 lg:hidden bg-white p-2 rounded-lg shadow-lg"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 pt-4">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
