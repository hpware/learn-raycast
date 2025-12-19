import { showToast, Toast, LocalStorage } from "@raycast/api";

export default async function YourData() {
  try {
    const your_item = await LocalStorage.getItem("your-new-data");
    await showToast({
      title: "Success",
      message: `Here is your data: ${your_item}`,
      style: Toast.Style.Success,
    });
  } catch (error) {
    console.log(error);
    await showToast({
      title: "Failed",
      message: "failed to read data :(",
      style: Toast.Style.Failure,
    });
  }
}
