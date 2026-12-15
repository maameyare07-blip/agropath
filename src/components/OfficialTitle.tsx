import { useLang, useText } from "@/lib/farmerI18n";

/** Keep the source title verifiable while leading with the reader’s language. */
export default function OfficialTitle({ title }: { title: string }) {
  const { lang } = useLang();
  const text = useText();
  return <>
    {text(title)}
    {lang !== "en" && <span lang="en" dir="ltr" className="block mt-1 text-sm font-normal text-muted-foreground" aria-label={text("Original English title")}>{title}</span>}
  </>;
}