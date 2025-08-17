import Container from "@/components/layouts/Container/Container";
import styles from "./hero.module.scss";
import logo from "@/public/images/3dlogo.webp"
import Image from "next/image";
import SplitText from "@/components/Bits/SplitText";
import CardSwap, { Card } from "@/components/Bits/CardSwap";
import Loader from "@/components/loader/Loader";
import Beams from "@/components/Bits/BackDropBoxs";
import BackDrops from "./BackDrops/BackDrops";
import buildingBannar from "@/public/images/bannar_building.webp"
function Hero() {
    return (
        <section className={styles.section}>
            {/* <Container>
            </Container>
            <Loader />
            <BackDrops /> */}
            <div className={styles.section__bannar}>
                <div className={styles.section__bannar__spliter}>


                    <div className={styles.section__dropContainer1}>
                        <div className={styles.section__drop1__tel}>
                            <p>Lorem ipsum dolor sit amet</p>
                        </div>
                        <div className={styles.section__drop1}>
                            <img src={buildingBannar.src} alt="" />
                            <div className={styles.section__drop1__gredient}></div>
                        </div>
                    </div>

                    <div className={styles.section__dropContainer2}>
                        <div className={styles.section__drop2}>
                            <img src={buildingBannar.src} alt="" />
                            <div className={styles.section__drop2__gredient}></div>
                        </div>
                        <div className={styles.section__drop3}>
                        </div>
                        <div className={styles.section__tel}>
                            <div>
                                <h3>test test</h3>
                                <p>
                                    Magnam culpa cupiditate id commodi ipsa qui possimus aliquam
                                </p>
                            </div>
                        </div>
                    </div>






                </div>



                
                <div className={styles.section__bannar__spliter}>
                    <div className={styles.section__drop4}>
                        <div className={styles.section__drop4__gredient}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero