import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { pageTitle } from "@/lib/pageTitle";

export function NotFound() {
  useDocumentTitle(pageTitle("Page not found"));

  return (
    <div>
      <h1 className="font-heading text-4xl leading-none font-bold tracking-wide uppercase md:text-6xl">
        Not found
      </h1>
    </div>
  );
}
