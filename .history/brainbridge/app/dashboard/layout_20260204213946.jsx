import NavigationShell from "@/app/components/NavigationShell";

export default function DashboardLayout({ children }) {
  return (
    <NavigationShell>
      {children}
    </NavigationShell>
  );
}
