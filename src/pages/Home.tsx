// import Glance from '../components/Glance'
// import GitLog from '../components/GitLog'
import Hero from '../components/Hero'
// import PhotoStrip from '../components/PhotoStrip'
// import ProjectList from '../components/ProjectList'
// import Section from '../components/Section'
// import { useT } from '../i18n/ui'
import { useTitle } from '../lib/useTitle'

export default function Home() {
  // const t = useT()
  useTitle()

  return (
    <>
      <div className="flex min-h-[calc(100dvh-2rem)] flex-col justify-center pb-16">
        <Hero />

        {/* <Section title={t('sectionGlance')} command="stat ." className="print:hidden">
          <Glance />
        </Section>

        <Section title={t('sectionExperience')} command="git log --graph">
          <GitLog />
        </Section>

        <Section title={t('sectionProjects')} command="ls projects/">
          <ProjectList />
        </Section>

        <Section title={t('sectionTechx')} command="open techx-2025/" className="print:hidden">
          <PhotoStrip />
        </Section> */}
      </div>
    </>
  )
}
