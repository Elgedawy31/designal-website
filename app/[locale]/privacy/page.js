import SubHeader from '@/components/Headers/SubHeader/SubHeader';
import Privacy from '@/components/Privacy/Privacy';
import { useTranslations } from 'next-intl';

function Page() {
    const t = useTranslations("privacy");

    return (
        <>
            <SubHeader title={t("title")} description="" />
            <Privacy />
        </>
    )
}

export default Page