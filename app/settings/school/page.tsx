// ============================================================================
// School Profile Page
//
// Allows administrators to configure the school's identity,
// contact information and branding.
// ============================================================================

import SchoolProfileForm from "@/components/settings/SchoolProfileForm";

export default function SchoolProfilePage() {
  return (
    <main className="space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          School Profile
        </h1>

        <p className="mt-2 text-slate-500">
          Configure your school's identity and branding.
        </p>
      </div>

      {/* School Profile Form */}
      <SchoolProfileForm />

    </main>
  );
}