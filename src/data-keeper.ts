import { showToast, Toast, LaunchProps, LocalStorage } from "@raycast/api";

export default async function ToastExport(props: LaunchProps<{ arguments: { text: string } }>) {
  const input = (props.arguments.text ?? "").trim();
  try {
    await LocalStorage.setItem("your-new-data", input);
    await showToast({
      title: "Success",
      message: "Saved your data!",
      style: Toast.Style.Success,
    });
  } catch (error) {
    console.log(error);
    await showToast({
      title: "Failed",
      message: "failed to save data :(",
      style: Toast.Style.Failure,
    });
  }
}
