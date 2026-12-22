import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { C, Doc, H2, List, P, RefTable } from "@/components/site/doc";
import { InstallCommand } from "@/components/site/install";
import { formatCount, formatDate, formatFinancialYear, formatMoney } from "@/lib/format";
import { itemUrl } from "@/lib/registry";

export const metadata: Metadata = { title: "Writing and formats", description: "Voice, errors, money and dates.", alternates: { canonical: "/docs/writing" } };

export default function Page() {
  return (
    <Doc href="/docs/writing" title="Writing and formats" lead="Calm, plain, a little warm. Say what happened and what to do next.">
      <H2>Voice</H2>
      <List items={["Sentence case everywhere.", "Short sentences. No exclamation marks, no emoji.", "Curly apostrophes: couldn’t, not couldn't.", "Name a feature by what it does."]} />
      <RefTable
        mono={false}
        head={["Instead of", "Write"]}
        rows={[
          ["Oops! Something went wrong!", "Couldn’t save that. Try again."],
          ["Invalid input", "Enter all 6 digits."],
          ["Unlock the power of your workspace", "Everything you keep, in one place."],
          ["Are you sure?", "Delete this bill? This can’t be undone."],
        ]}
      />
      <H2>Formats</H2>
      <P>One set of helpers, so a date or an amount reads the same on every screen.</P>
      <InstallCommand urls={[itemUrl("lib-format")]} />
      <RefTable
        head={["Call", "Gives"]}
        rows={[
          [`formatMoney("123456.5")`, formatMoney("123456.5")],
          [`formatCount(154823)`, formatCount(154823)],
          [`formatDate("2026-12-22")`, formatDate("2026-12-22")],
          [`formatFinancialYear("2026-04-01", "2027-03-31")`, formatFinancialYear("2026-04-01", "2027-03-31")],
        ]}
      />
      <P>
        <C>formatMoney</C> takes text, not a number, so rounding errors never reach an amount. Keep money as text or whole paise all the way through.
      </P>
      <CodeBlock code={`import { formatMoney } from "@/lib/format";\n\n<Td numeric>{formatMoney(bill.total)}</Td>`} />
      <H2>Status</H2>
      <P>The same state has the same colour in every product.</P>
      <RefTable
        mono={false}
        head={["State", "Colour"]}
        rows={[
          ["Expired, blocked, long overdue", "Critical, or a red tint"],
          ["Near expiry, low stock, overdue", "Amber tint"],
          ["Paid, synced, posted", "Success, or a green tint"],
          ["Draft, held, waiting to sync", "Slate tint"],
        ]}
      />
    </Doc>
  );
}
