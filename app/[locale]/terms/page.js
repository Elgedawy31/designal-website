import SubHeader from '@/components/Headers/SubHeader/SubHeader'
import Terms from '@/components/terms/Terms';
import { useTranslations } from 'next-intl';

function Page() {
  const t = useTranslations("Terms");

  return (
    <>
      <SubHeader title={t("title")} description="" />
      <Terms />
    </>
  )
}

export default Page;
