import { ArrowLeft, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

const link = "inline-flex h-8 max-w-full items-center gap-2 rounded-pill px-3 text-[13px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover hover:text-ink pointer-coarse:h-10";

/** At the top of a sub chat: the way back to the chat it came from. */
export function MainChatLink({ title, href, className }: { title: string; href: string; className?: string }) {
  return (
    <a href={href} className={cn(link, className)}>
      <ArrowLeft aria-hidden className="size-3.5 shrink-0" />
      <span className="truncate">Sub chat of {title}</span>
    </a>
  );
}

/** Under an answer: the side conversations that started from it. */
export function SubChatLinks({ chats, className }: { chats: readonly { id: string; title: string; href: string }[]; className?: string }) {
  if (!chats.length) return null;
  return (
    <ul aria-label="Sub chats from this answer" className={cn("flex flex-wrap gap-2", className)}>
      {chats.map((c) => (
        <li key={c.id} className="max-w-full">
          <a href={c.href} className={link}>
            <GitBranch aria-hidden className="size-3.5 shrink-0" />
            <span className="truncate">{c.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
