import type { User } from "@data/users";
import { cn } from "@/lib/utils";

/** Initials on the reader's color. Decorative: the name is always nearby. */
export function UserAvatar({
  user,
  className,
}: {
  user: User;
  className?: string;
}) {
  const initials = user.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white",
        className,
      )}
      style={{ backgroundColor: user.avatarColor }}
    >
      {initials}
    </span>
  );
}
