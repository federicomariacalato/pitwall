import { Button } from "@/components/ui/button";

type WinnersErrorNoticeProps = {
  refetch: () => void;
};

export function WinnersErrorNotice({ refetch }: WinnersErrorNoticeProps) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-4 rounded-lg border border-destructive/40 px-4 py-2.5 text-sm"
    >
      <span className="text-muted-foreground">Race winners couldn't be loaded.</span>
      <Button onClick={() => refetch()} variant="secondary" size="sm">
        Retry
      </Button>
    </div>
  );
}
