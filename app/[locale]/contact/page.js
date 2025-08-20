import Cards from "@/components/Contact/Cards/Cards";
import Form from "@/components/Contact/Form/Form";
import SubHeader from "@/components/Headers/SubHeader/SubHeader";
import Questions from "@/components/Home/Questions/Questions";
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("ContactPage")

  return (
    <>
      <SubHeader title={t("title")} description={t("description")}/>
      
      
      <Cards />
      <Questions />
      <Form />
    </>
  );
}
