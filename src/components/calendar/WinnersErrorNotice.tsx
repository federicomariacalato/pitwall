import { Button } from "@/components/ui/button";
import { isRateLimited, rateLimitDescription } from "../rateLimit";

type WinnersErrorNoticeProps = {
  error: Error;
  refetch: () => void;
};

export function WinnersErrorNotice({ error, refetch }: WinnersErrorNoticeProps) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-4 rounded-lg border border-destructive/40 px-4 py-2.5 text-sm"
    >
      <span className="text-muted-foreground">
        {isRateLimited(error) ? rateLimitDescription : "Race winners couldn't be loaded."}
      </span>
      <Button onClick={() => refetch()} variant="secondary" size="sm">
        Retry
      </Button>
    </div>
  );
}
