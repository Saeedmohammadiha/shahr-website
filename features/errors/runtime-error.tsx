import {
  Button,
} from "../../components/primitives/button";
import {
  StatusPage,
} from "../../components/status-page";

export const runtimeErrorTitle = "مشکلی پیش آمد";

export function RuntimeError({
  retry,
}: {
  retry: () => void;
}) {
  const retryAction = (
    <Button className={"cursor-pointer transition-colors hover:bg-[#bd1529]"} onClick={retry} variant={"primary"}>
      {"تلاش دوباره"}
    </Button>
  );

  return (
    <StatusPage
      actions={retryAction}
      description={"در بارگذاری این صفحه مشکلی پیش آمد. لطفاً دوباره تلاش کنید."}
      title={runtimeErrorTitle}
    />
  );
}
