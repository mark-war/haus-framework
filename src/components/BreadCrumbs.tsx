"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (!pathname) return null;

  const segments = pathname.split("/").filter((seg) => seg.length > 0);

  if (segments.length === 0) return null;

  const buildHref = (index: number) =>
    "/" + segments.slice(0, index + 1).join("/");

  const formatLabel = (segment: string) =>
    segment.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <nav className="bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-3 text-sm text-gray-600">
        <ol className="flex flex-wrap items-center space-x-1">
          <li>
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          {segments.map((segment, index) => {
            const href = buildHref(index);
            const isLast = index === segments.length - 1;

            return (
              <li key={href} className="flex items-center space-x-1">
                <span>/</span>
                {isLast ? (
                  <span className="text-gray-800 font-medium">
                    {formatLabel(segment)}
                  </span>
                ) : (
                  <Link href={href} className="hover:text-blue-600">
                    {formatLabel(segment)}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
