import { redirect } from "next/navigation";

type PageProps = { searchParams: { g?: string } };

// Section "program" đã bị tắt, điều hướng về trang chủ
export default function Page({ searchParams }: PageProps) {
  redirect(searchParams.g ? `/${searchParams.g}` : "/");
}
