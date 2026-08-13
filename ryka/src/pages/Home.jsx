import Hero from '../components/sections/Hero.jsx'
import SectionBuilder from '../components/sections/SectionBuilder.jsx'
import MediaRecognition from '../components/sections/MediaRecognition.jsx'
import SectionDesigner from '../components/sections/SectionDesigner.jsx'
import SectionEngineer from '../components/sections/SectionEngineer.jsx'
import SectionHybrid from '../components/sections/SectionHybrid.jsx'
import SectionIdeas from '../components/sections/SectionIdeas.jsx'
import SectionAbout from '../components/sections/SectionAbout.jsx'
import Credentials from '../components/sections/Credentials.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <SectionBuilder />
      <MediaRecognition />
      <hr className="hairline container" />
      <SectionDesigner />
      <SectionEngineer />
      <SectionHybrid />
      <SectionIdeas />
      <hr className="hairline container" />
      <SectionAbout />
      <Credentials />
      <FinalCTA />
    </>
  )
}
