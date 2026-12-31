import { MainChatLink, SubChatLinks } from "@/components/ui/sub-chats";

export default function SubChatsDemo() {
  return (
    <div className="flex w-full max-w-[460px] flex-col items-start gap-5">
      <MainChatLink title="Trip ideas for January" href="#main" />
      <div className="flex flex-col gap-3">
        <p className="text-[14px]">Goa is warm and dry in January, and the trains still have seats.</p>
        <SubChatLinks
          chats={[
            { id: "1", title: "Night train or morning train?", href: "#train" },
            { id: "2", title: "Quiet beaches", href: "#beaches" },
          ]}
        />
      </div>
    </div>
  );
}
