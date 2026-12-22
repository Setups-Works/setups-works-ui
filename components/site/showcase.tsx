import { Card } from "@/components/ui/card";
import ActivityLines from "@/examples/activity-line-demo";
import Badges from "@/examples/badge-demo";
import BarcodeInputDemo from "@/examples/barcode-input-demo";
import ChatDemo from "@/examples/chat-demo";
import ChoiceDemo from "@/examples/choice-demo";
import CommandDemo from "@/examples/command-demo";
import DataTableDemo from "@/examples/data-table-demo";
import DatePickerDemo from "@/examples/date-picker-demo";
import OtpInputDemo from "@/examples/otp-input-demo";
import ProgressRingDemo from "@/examples/progress-ring-demo";
import RecordButtonDemo from "@/examples/record-button-demo";
import DayChartStacked from "@/examples/day-chart-stacked";
import QuickAddDemo from "@/examples/quick-add-demo";
import SwitchDemo from "@/examples/switch-demo";
import TaskRowDemo from "@/examples/task-row-demo";

/** The home page wall. Every piece is the real component, taken from its docs example. */
export function Showcase() {
  return (
    <div className="grid items-start gap-[18px] md:grid-cols-2 xl:grid-cols-[1fr_1.25fr_1fr]">
      <div className="flex min-w-0 flex-col gap-[18px]">
        <Card className="flex flex-col items-center gap-5">
          <ProgressRingDemo />
          <TaskRowDemo />
        </Card>
        <Card>
          <ChoiceDemo />
        </Card>
        <Card>
          <OtpInputDemo />
        </Card>
        <Card>
          <SwitchDemo />
        </Card>
      </div>
      <div className="flex min-w-0 flex-col gap-[18px]">
        <QuickAddDemo />
        <Card>
          <DayChartStacked />
        </Card>
        <DataTableDemo />
        <Card>
          <ChatDemo />
        </Card>
        <Card>
          <Badges />
        </Card>
      </div>
      <div className="flex min-w-0 flex-col gap-[18px] md:col-span-2 md:grid md:grid-cols-2 xl:col-span-1 xl:flex">
        <CommandDemo />
        <Card className="flex flex-col gap-5">
          <BarcodeInputDemo />
          <DatePickerDemo />
        </Card>
        <Card className="flex flex-col items-start gap-4">
          <ActivityLines />
          <RecordButtonDemo />
        </Card>
      </div>
    </div>
  );
}
