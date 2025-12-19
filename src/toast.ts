import { showToast, Toast, LaunchProps } from "@raycast/api";

export default async function ToastExport(props: LaunchProps<{ arguments: { text: string } }>) {
  const input = (props.arguments.text ?? "").trim().toLowerCase();

  const isFail = input === "fail" || input === "failed" || input === "error";

  await showToast({
    title: isFail ? "Failed" : "Success",
    message: input ? `Input: ${input}` : "No input provided.",
    style: isFail ? Toast.Style.Failure : Toast.Style.Success,
  });
}
