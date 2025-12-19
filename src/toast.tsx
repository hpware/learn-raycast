import { showToast, Toast } from "@raycast/api";

export default function ToastExport() {
  showToast({
    title: "Hello World!",
    message: "This is a toast message.",
    style: Toast.Style.Success,
  });
}
