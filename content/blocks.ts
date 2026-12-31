export type BlockDoc = {
  slug: string;
  title: string;
  description: string;
  profile: "Workspace" | "Operations" | "Account";
  height: number;
  /** The sample menu it imports from components/blocks. */
  nav?: "shop-nav" | "workspace-nav";
};

export const blocks: BlockDoc[] = [
  { slug: "workspace-home", title: "Workspace home", description: "One bar to add anything, seven days of events and to-dos, and cards people arrange for themselves.", profile: "Workspace", height: 960, nav: "workspace-nav" },
  { slug: "task-planner", title: "Task planner", description: "Type a task in plain words. Group by day or priority, right-click for more, press ? for the keys.", profile: "Workspace", height: 760, nav: "workspace-nav" },
  { slug: "assistant", title: "Assistant", description: "A chat that shows its sources, drafts and waits for a yes, with files, connected apps and a choice of model.", profile: "Workspace", height: 680, nav: "workspace-nav" },
  { slug: "note-editor", title: "Note editor", description: "A list, a page to write on, autosave and a share link.", profile: "Workspace", height: 640, nav: "workspace-nav" },
  { slug: "journal", title: "Journal", description: "Write or speak an entry, and find any day in the calendar.", profile: "Workspace", height: 700, nav: "workspace-nav" },
  { slug: "health", title: "Health", description: "One day as two rings and six figures, with the week to pick a day from.", profile: "Workspace", height: 860, nav: "workspace-nav" },
  { slug: "widgets-board", title: "Widgets", description: "Say what to keep an eye on, or start from an example. Every widget is live.", profile: "Workspace", height: 860, nav: "workspace-nav" },
  { slug: "automations", title: "Automations", description: "What the app does by itself, what each one reads, and how much of the plan is used.", profile: "Workspace", height: 760, nav: "workspace-nav" },
  { slug: "library", title: "Library", description: "Every file in one place, as a gallery or a list, with the details in a sheet.", profile: "Workspace", height: 800, nav: "workspace-nav" },
  { slug: "operations-home", title: "Operations home", description: "Figures that link to the screen behind them, and one thing worth a look.", profile: "Operations", height: 760, nav: "shop-nav" },
  { slug: "sales-dashboard", title: "Sales dashboard", description: "Three figures, a chart you can read by keyboard, and the best sellers.", profile: "Operations", height: 860, nav: "shop-nav" },
  { slug: "pos-counter", title: "Counter", description: "Billing without a mouse. Scan or type, then F10 to save.", profile: "Operations", height: 640, nav: "shop-nav" },
  { slug: "medicine-list", title: "List with search and edit", description: "Search, filter, sort, page, edit in a sheet, confirm a delete.", profile: "Operations", height: 700, nav: "shop-nav" },
  { slug: "purchase-entry", title: "Purchase entry", description: "A supplier invoice, typed line by line from the keyboard.", profile: "Operations", height: 680, nav: "shop-nav" },
  { slug: "sales-report", title: "Sales register", description: "Filters, totals and the bills behind them, with a CSV export.", profile: "Operations", height: 740, nav: "shop-nav" },
  { slug: "sign-in", title: "Sign in", description: "A password, or a code by email.", profile: "Account", height: 600 },
  { slug: "welcome-setup", title: "First-run setup", description: "One question at a time. Going back keeps every answer.", profile: "Account", height: 620 },
  { slug: "settings", title: "Settings", description: "Profile, dates, card order and email choices.", profile: "Account", height: 700, nav: "workspace-nav" },
];
