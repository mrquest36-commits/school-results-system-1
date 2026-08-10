type SettingsLayoutProps = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default function SettingsLayout({
  children,
  sidebar,
}: SettingsLayoutProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">

      <aside>
        {sidebar}
      </aside>

      <main className="space-y-6">
        {children}
      </main>

    </div>
  );
}