import RegistrationComplete from "@/app/components/RegistrationComplete";

// Preview-only route: no registration or database writes.
export default function RegistrationCompletePreviewPage() {
  return <RegistrationComplete preview />;
}
