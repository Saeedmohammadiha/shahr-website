import {
  type Metadata,
} from "next";
import {
  StatusPage,
} from "../components/status-page";

const description = "ممکن است نشانی را اشتباه وارد کرده باشید یا صفحه جابه‌جا شده باشد.";
const title = "صفحه پیدا نشد";

export const metadata: Metadata = {
  description,
  title,
};

export default function NotFound() {
  return <StatusPage code={"۴۰۴"} description={description} title={title} />;
}
