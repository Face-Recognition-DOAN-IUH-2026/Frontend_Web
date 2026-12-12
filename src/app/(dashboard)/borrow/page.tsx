import { redirect } from "next/navigation";
import BorrowSlipList from "./BorrowSlipList";

export default async function BorrowManagementPage({
  searchParams,
}: {
  searchParams: Promise<{ barcode?: string | string[] }>;
}) {
  const { barcode } = await searchParams;
  const code = Array.isArray(barcode) ? barcode[0] : barcode;
  if (code) redirect("/borrow/new?barcode=" + encodeURIComponent(code));

  return <BorrowSlipList />;
}
