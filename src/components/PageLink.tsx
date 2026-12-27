"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = Omit<React.ComponentProps<typeof Link>, "href" | "onClick"> & { href: string; onClick?: () => void };

/** A link in the header or footer. On the page it points to, it goes back to the top. */
export default function PageLink({ onClick, ...props }: Props) {
  const here = usePathname() === props.href;
  return (
    <Link
      {...props}
      onClick={(event) => {
        onClick?.();
        if (!here || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        window.scrollTo({ top: 0 });
      }}
    />
  );
}
