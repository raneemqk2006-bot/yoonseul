import Header from "../Components/LayOut/Header";
import Footer from "../Components/LayOut/Footer";
import "./about-style.css";
export default function About(){
    return(
        <>
        <Header />

            <main className="about-page">
                <section className="about-intro">
                    <span className="about-label">A LITTLE ABOUT US</span>

                    <h1>
                        Beauty is found in
                        <br />
                        the <em>little moments.</em>
                    </h1>

                    <p>
                        A softer approach to skincare, inspired by simplicity,
                        nature, and the beauty of everyday rituals.
                    </p>
                </section>
                <section className="about-story">

                    <div className="story-image image-frame">
                        <img
                            src="/public/Instagram.jpg"
                            alt="YOONSEUL skincare story"
                        />
                        <span className="image-caption">
                            THE ART OF EVERYDAY CARE
                        </span>
                    </div>

                    <div className="story-content">
                        <span className="about-label">OUR STORY</span>

                        <h2>
                            More than
                            <br />
                            <em>skincare.</em>
                        </h2>

                        <p>
                            We believe that taking care of your skin should
                            feel like a moment of calm in the middle of
                            everyday life.
                        </p>

                        <p>
                            YOONSEUL was created around the idea that beauty
                            doesn't need to be complicated. It's found in
                            thoughtful choices, gentle routines, and the
                            little things we do for ourselves.
                        </p>

                        <span className="story-signature">
                            With care, YOONSEUL.
                        </span>
                    </div>

                </section>
                <section className="about-gallery">

                    <div className="gallery-heading">
                        <span className="about-label">A VISUAL JOURNEY</span>
                        <h2>Inspired by <em>simplicity.</em></h2>
                    </div>

                    <div className="gallery-grid">

                        <div className="gallery-item gallery-tall image-frame">
                            <img
                                src="/public/mask.jpg"
                                alt="Skincare inspiration"
                            />
                        </div>

                        <div className="gallery-item gallery-small image-frame">
                            <img
                                src="/public/centellaa.jpg"
                                alt="Beauty and skincare details"
                            />
                        </div>

                        <div className="gallery-item gallery-small image-frame">
                            <img
                                src="/public/skin.jpg"
                                alt="Natural skincare inspiration"
                            />
                        </div>

                    </div>

                </section>
                <section className="about-philosophy">

                    <span className="about-label">OUR PHILOSOPHY</span>

                    <h2>
                        A ritual, not a routine.
                    </h2>

                    <p>
                        Skincare is not about perfection. It's about
                        slowing down, enjoying the process, and giving
                        yourself a little care every day.
                    </p>

                    <div className="philosophy-line"></div>

                    <span className="philosophy-brand">YOONSEUL</span>

                </section>
            </main>
            <Footer/>
        </>
    )
}