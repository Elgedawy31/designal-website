import Container from '@/components/layouts/Container/Container';
import styles from "./about.module.scss";
import Tabs from '@/components/Tabs/Tabs';
import SectionsHead from '@/components/Headers/sections/Sections';

function About() {

  // -----Tabs items-----
  const items = [
    {
      label: <div className='flex items-center gap-1 cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-notebook-pen-icon lucide-notebook-pen"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /><path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" /><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /></svg> <h4>Mission</h4></div>,
      description: `aaTo become a trusted leader in smart and 
      sustainable design solutions for reinforced 
      concrete buildings throughout Saudi Arabia and 
      the region`
    },
    {
      label: <div className='flex items-center gap-1 cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-telescope-icon lucide-telescope"><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /><path d="m13.56 11.747 4.332-.924" /><path d="m16 21-3.105-6.21" /><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /><path d="m6.158 8.633 1.114 4.456" /><path d="m8 21 3.105-6.21" /><circle cx="12" cy="13" r="2" /></svg> <h4>Vision</h4></div>,
      description: `To become a trusted leader in smart and 
      sustainable design solutions for reinforced 
      concrete buildings throughout Saudi Arabia and 
      the region`
    },
    {
      label: <div className='flex items-center gap-1 cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /></svg> <h4>Team</h4></div>,
      description: `
Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi quisquam delectus fugiat, dolorem inventore debitis autem iste fuga provident atque iusto quos. Similique voluptate voluptates sapiente placeat laboriosam praesentium asperiores!
  `
    },
  ];

  return (
    <section className={styles.section} id='about'>
      <Container>
        <div className={styles.section__container}>
          <div className="flex flex-wrap -mx-4 items-center">
            <div className="w-full md:w-5/12 px-4 h-full">
              <div className={styles.imgWrapper1}>
                <img
                  src="https://placehold.jp/400x600.png"
                  alt="Car mechanic 1"
                />
              </div>
            </div>

            <div className="w-full md:w-7/12 px-4">

              <SectionsHead subtitle={"ABOUT DESIGNAL"} title={"Where Expertise Meets Every Engine"} description={"Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"} />
              <Tabs items={items} />
              <div className={styles.experience}>
                <div className={styles.hex}>
                  <span className={styles.icon}>🔧</span>
                  <strong>25+</strong>
                  <span>Years of experience</span>
                </div>
              </div>

              <button className={styles.readMoreBtn}>READ MORE →</button>
            </div>
          </div>
        </div>
      </Container>
      <div className={styles.section__backdrop}></div>
    </section>
  )
}

export default About;
