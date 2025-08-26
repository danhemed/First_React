import Header from './comps/Header'
import ProfileCard from './comps/ProfileCard'
import Footer from './comps/Footer'
import { db } from './assets/db'
import momoImg from './assets/Momo_staring.webp'

export default function App() {
  return (
    <div>
      <Header />
      <div id='cards'>
        <ProfileCard pathImg={db.avatar1.pathImg} name={db.avatar1.name} description={db.avatar1.description} type={"Friend"} />
        <ProfileCard pathImg={db.avatar2.pathImg} name={db.avatar2.name} description={db.avatar2.description} type={"Teacher"} />
        <ProfileCard pathImg={momoImg} name={db.avatar3.name} description={db.avatar3.description} type={"Student"} />
      </div>
      <Footer />
    </div>
  )
}
