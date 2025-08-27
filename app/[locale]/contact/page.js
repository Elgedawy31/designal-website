import Cards from "@/components/Contact/Cards/Cards";
import Form from "@/components/Contact/Form/Form";
import SubHeader from "@/components/Headers/SubHeader/SubHeader";
import Questions from "@/components/Contact/Questions/Questions";
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("ContactPage");

  return (
    <>
      <SubHeader title={t("title")} description={t("description")}/>
      {/* this section is for communication cards it works you can uncomment it i have made this comment in 8/25/2025 */}
      {/* <Cards /> */}
      <Questions />
      <Form />
    </>
  );
}
