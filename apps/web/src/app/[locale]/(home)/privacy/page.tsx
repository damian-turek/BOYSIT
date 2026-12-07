import { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'PrivacyPage' })

  return {
    title: t('metaTitle'),
  }
}

const SECTION_KEYS = [
  ['s1Title', 's1Body'],
  ['s2Title', 's2Body'],
  ['s3Title', 's3Body'],
  ['s4Title', 's4Body'],
  ['s5Title', 's5Body'],
  ['s6Title', 's6Body'],
  ['s7Title', 's7Body'],
  ['s8Title', 's8Body'],
  ['s9Title', 's9Body'],
] as const

export default function PrivacyPage() {
  const t = useTranslations('PrivacyPage')

  return (
    <main className="mt-16 max-w-3xl mx-auto px-4 py-16">
      <h1 className="tiles-title-font text-gray-100 mb-2">{t('title')}</h1>
      <p className="body-small text-gray-60 mb-8">{t('lastUpdated')}</p>

      <div className="flex flex-col gap-6 body-font text-gray-100">
        {SECTION_KEYS.map(([titleKey, bodyKey], index) => (
          <section key={titleKey} id={index === 5 ? 'cookies' : undefined}>
            <h2 className="body-large mb-2">{t(`sections.${titleKey}`)}</h2>
            <p>{t(`sections.${bodyKey}`)}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
