import { permanentRedirect } from "next/navigation";

// Contact details live in the footer; this keeps old /contact links working.
export default function Page() {
  permanentRedirect("/#get-in-touch");
}
