import Checklist from './components/Checklist';
import Notebook from './components/Notebook';
import MediaGallery from './components/MediaGallery';
import Explore from './components/Explore';
import { SITE_URL, SITE_NAME, PERSON_ID } from '@/lib/site'
import ReadingDesk from './components/ReadingDesk'
import Hero from './components/Hero'
import VisitInfo from './components/VisitInfo'
import Specializations from './components/Specializations'
import AboutPreview from './components/AboutPreview'
import LatestArticles from './components/LatestArticles'
import TreatmentProcess from './components/TreatmentProcess'
import HomeContact from './components/HomeContact'

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: 'Enes Arıca',
        inLanguage: 'tr-TR',
        publisher: { '@id': PERSON_ID },
      }) }} />
      <Hero />
      <ReadingDesk />
      <Notebook />
      <Explore />
      <LatestArticles />
      <AboutPreview />
      <MediaGallery />
      <VisitInfo />
      <Specializations />
      <Checklist />
      <TreatmentProcess />
      <HomeContact />
    </>
  )
}
