import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return <div className="empty-state">
    <h1>Page unavailable</h1>
    <p>Return to the workspace to find available guides and resources.</p>
    <Link href="/" className="button button-primary">Back to Overview<ArrowRight size={16} aria-hidden="true" /></Link>
  </div>;
}
