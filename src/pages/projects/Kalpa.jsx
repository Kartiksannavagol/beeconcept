import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link, useNavigate } from 'react-router-dom';
import "../../styles/kalpa.css";

/* ── CARD ARROW ICON (embedded) ──────────────────────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT11BrD84SqKK0ARCcEoKkDY4omqMcIK35IYpypWu0LZ30cjHZcH5+TgcHB5zKaDqd0nA4VLUpiPY7VAWpjSgagh2yJJlMkuM4/xxn8Vxc16VarSbdggdaRxo1t6UryYeXs9ksHR0d0e7urio8gBwfH1MsFlO/Z7OZTrR6PIpLtqKBQz7p9/v3v7kDqVRKWYQ7wdE2wCEhxUofYuAUx1apVqtsM/UGGBPR8PUL6bwkOkoByOVyqvR6PUokEixEHef/BogBEz9EP7Bvi8WiskWlUlGF4YzCsKeDIok2nsD8hoWWSiXa2dmhfD5PzWbz/hx3hjGMtPhsyR4DsoD9W6/XlX/j8fhfghnOIMsfqAZRtBTpLhnAGSGTySjRrVaLCoXCo4NJu90mU9DxW+m8TjT3WPwoODs89O9jGOTmZRrSSXERcHJy0iJNvuYos895pFsRg06n81JqoBvGr5GqHKmNFF0/4Jmuro04y/PGf5c2y7WugXY+zdGmDcHPMlmha1cuWEkMsKJ4DpsEWX2bMIDgDyYNjRa2uBlPzF1aH2ofxLSx8WocN+UoGOVuS6w3bqx3mDDNLsMqn2g1dDkYtjtN1jtM8Pg3ePwOwnmi7nf6OoHYzxCbwP2s5zhBNyDTEG+zWmexN6jLNjtKD1nJVq+3NHOwEH4DUVFaegPoVNfb7uWhuRtEbEhISMgT5Bdtj0XdRfjvhwAAAABJRU5ErkJggg==";

/* ── PROJECTS DATA (excludes Kalpa itself) ───────────────────────── */
const ALL_PROJECTS = [
  { id: 1, title: "Sterkros",       year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-6VgHGL0U.mp4",         pagePath: "/sterkros" },
  { id: 3, title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 4, title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5, title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6, title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4", pagePath: "/website" },
  { id: 7, title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 8, title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/case%2008-B0n0VsS3.mp4", pagePath: "/magazine" },
  { id: 9, title: "Title Design",   year: "2023", categories: ["Title Design"],                                    videoPath: "/assets/htitle-S7xOcvJ7.mp4",    pagePath: "/titledesign" },
];

/* ── PROJECT CARD ────────────────────────────────────────────────── */
const ProjectCard = ({ year, title, categories, videoPath, pagePath }) => (
  <div className="mgf-card">
    <Link
      to={pagePath}
      className="mgf-card__media"
      onClick={() => window.scrollTo(0, 0)}
    >
      <video className="mgf-card__video" muted loop autoPlay playsInline
        disablePictureInPicture controlsList="nodownload nofullscreen noremoteplayback">
        <source src={videoPath} type="video/mp4" />
      </video>
      <div className="mgf-card__overlay">
        <div className="mgf-card__tags">
          {categories.map((cat, i) => (
            <span key={i} className="mgf-card__tag">{cat}</span>
          ))}
        </div>
        <button className="mgf-card__arrow-btn">
          <img src={CARD_ARROW_ICON} alt="Open project" className="mgf-card__arrow-icon" />
        </button>
      </div>
    </Link>
    <div className="mgf-card__meta">{year}&nbsp;&nbsp;•&nbsp;&nbsp;{title}</div>
  </div>
);

/* ── MORE GOOD STUFF ─────────────────────────────────────────────── */
const MoreGoodStuff = () => {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const shuffled = [...ALL_PROJECTS].sort(() => Math.random() - 0.5);
    setProjects(shuffled.slice(0, 2));
  }, []);

  const goToWorkSection = () => {
  navigate('/#work');


    setTimeout(() => {
      const workSection = document.getElementById('work');

      if (workSection) {
        workSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 500);
  };

  return (
    <div className="mgf-section">
      <div className="mgf-section__inner">
        <div className="mgf-header">

          <div className="mgf-header__label">
            • More Good Stuff
          </div>

          <div className="mgf-header__row">

            <h1 className="mgf-header__title">
              Latest From <br /> Our Studio
            </h1>

            <button
              onClick={goToWorkSection}
              className="mgf-browse-btn"
            >
              Browse our work
            </button>

          </div>
        </div>

        <div className="mgf-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              year={project.year}
              title={project.title}
              categories={project.categories}
              videoPath={project.videoPath}
              pagePath={project.pagePath}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── PROPS SLIDER ────────────────────────────────────────────────── */
const PropsSlider = ({ leftImage, rightImage, centerIcon, propsColor = "red" }) => {
  const containerRef = useRef(null);
  const dividerRef   = useRef(null);
  const rightImgRef  = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [sliderPos,  setSliderPos]  = useState(0.5);
  const [doNudge,    setDoNudge]    = useState(false);
  const [nudgeCount, setNudgeCount] = useState(0);
  const [inView,     setInView]     = useState(false);

  const calcPos = useCallback((clientX) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    setSliderPos(Math.max(0, Math.min(1, (clientX - left) / width)));
  }, []);

  const applyPosition = useCallback(() => {
    if (!dividerRef.current || !rightImgRef.current) return;
    const pct = `${sliderPos * 100}%`;
    dividerRef.current.style.left = pct;
    rightImgRef.current.style.clipPath = `inset(0 0 0 ${pct})`;
  }, [sliderPos]);

  const onDragStart = useCallback((e) => {
    setIsDragging(true);
    setDoNudge(false);
    calcPos(e.type.includes("touch") ? e.touches[0].clientX : e.clientX);
  }, [calcPos]);
  const onDragEnd = useCallback(() => setIsDragging(false), []);
  const onDragMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    calcPos(e.type.includes("touch") ? e.touches[0].clientX : e.clientX);
  }, [isDragging, calcPos]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      setDoNudge(entry.isIntersecting);
      if (entry.isIntersecting) setNudgeCount(0);
    }, { threshold: 0.1 });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => { if (containerRef.current) observer.unobserve(containerRef.current); };
  }, []);

  useEffect(() => {
    if (!inView || nudgeCount >= 6) return;
    const t = setTimeout(() => setNudgeCount((n) => n + 1), 2000);
    return () => clearTimeout(t);
  }, [inView, nudgeCount]);

  useEffect(() => { applyPosition(); }, [applyPosition]);
  useEffect(() => {
    if (containerRef.current)
      calcPos(containerRef.current.getBoundingClientRect().width / 2);
  }, [calcPos]);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mousemove", onDragMove);
    window.addEventListener("touchmove", onDragMove, { passive: false });
    window.addEventListener("mouseup",   onDragEnd);
    window.addEventListener("touchend",  onDragEnd);
    return () => {
      window.removeEventListener("mousemove", onDragMove);
      window.removeEventListener("touchmove", onDragMove);
      window.removeEventListener("mouseup",   onDragEnd);
      window.removeEventListener("touchend",  onDragEnd);
    };
  }, [isDragging, onDragMove, onDragEnd]);

  const arrowClass = useMemo(
    () => (doNudge && nudgeCount < 6 ? "ps-arrow ps-arrow--nudge" : "ps-arrow"),
    [doNudge, nudgeCount]
  );

  return (
    <div ref={containerRef} className="ps-container">
      <img src={leftImage}  alt="Props"   className="ps-img ps-img--left"  draggable={false} />
      <img ref={rightImgRef} src={rightImage} alt="Package" className="ps-img ps-img--right"
           draggable={false} style={{ clipPath: "inset(0 0 0 50%)" }} />
      <div ref={dividerRef} className="ps-divider"
           onMouseDown={onDragStart} onTouchStart={onDragStart} style={{ left: "50%" }}>
        <div className="ps-divider__line" />
        <div className={`ps-handle ${arrowClass}`}
             style={{ backgroundImage: `url(${centerIcon})`, backgroundSize: "contain",
                      backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
      </div>
      {sliderPos >= 0.5 && (
        <div className="ps-label ps-label--left" style={{ color: propsColor }}>Props</div>
      )}
      {sliderPos <= 0.5 && (
        <div className="ps-label ps-label--right" style={{ color: propsColor }}>Package</div>
      )}
    </div>
  );
};

/* ================================================================
   Main Kalpa page
   ================================================================ */
export default function Kalpa() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col font-Poppins-Regular">
      <Header isLoading={false} />

      <main className="flex-grow text-white">

        {/* ── SECTION 1: HERO — video + text ── */}
        <section className="container mx-auto max-w-full overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch px-6 md:px-0 my-4 md:my-10">
            <div className="w-full md:w-[54%] flex">
              <div className="aspect-video w-full h-full">
                <video
                  className="w-full h-full object-cover"
                  src="/assets/1-D3jkv_mG.mp4"
                  autoPlay muted loop playsInline disablePictureInPicture
                  controlsList="nodownload nofullscreen noremoteplayback"
                />
              </div>
            </div>
            <div className="w-full md:w-[46%] md:px-16 lg:px-20 xl:pl-28 flex flex-col justify-center py-8 md:py-0">
              <h1
                style={{ lineHeight: "1.35" }}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-[55px] font-Poppins-Medium leading-tight"
              >
                Kalpa organic <br />Oil Product
              </h1>
              <p className="text-sm md:text-base lg:text-lg xl:text-xl font-Poppins-Regular pt-6">
                Bee concept<sup>®</sup> crafted a sophisticated modern oil product brand
                identity, Package and Motion Graphics for The Kalpa Group.
              </p>
              <div className="mt-6">
                <p className="font-Poppins-SemiBold text-sm md:text-base lg:text-lg xl:text-xl mb-2">
                  Bee concept<sup>®</sup> Scope of Work:
                </p>
                <ul className="list-none space-y-1 font-Poppins-Regular text-sm md:text-base lg:text-lg mt-2">
                  <li>• Brand Identity &amp; Guideline</li>
                  <li>• 3D Renders</li>
                  <li>• Brand Collaterals</li>
                  <li>• Motion Graphics</li>
                  <li>• Packaging</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: QUOTE 1 ── */}
        <section className="px-6 sm:px-8 md:px-14 lg:px-24 xl:px-32 relative">
          <h1
            style={{ lineHeight: "1.35" }}
            className="font-Poppins-Medium text-3xl md:text-4xl lg:text-6xl xl:text-7xl lg:pt-4 pb-12 md:pb-28 lg:pb-32 text-beetxt mx-auto inline-block"
          >
            <img className="w-8 md:w-14 lg:w-24 inline-block" src="/assets/quote1.png" alt="Opening Quote" />
            Bee concept<sup>®</sup> elevated The Kalpa Group brand to a new level and made
            it more global and all over{" "}
            <span className="relative inline-block">
              India.
              <img
                className="absolute w-8 md:w-14 lg:w-20 py-12 md:py-14 lg:py-[104px] -ml-8 md:-ml-14 lg:-ml-20"
                src="/assets/quote2.png"
                alt="Closing Quote"
                style={{ top: "-0.5rem", left: "100%" }}
              />
            </span>
          </h1>
        </section>

        {/* ── SECTION 3: FULL-WIDTH IMAGE (typography / gold text) ── */}
        <section className="w-full relative">
          <img
            src="/assets/1-CU8CNmpB.jpg"
            alt="Typography design with gold text"
            className="object-cover w-full h-full"
          />
        </section>

        {/* ── SECTION 4: SPLIT — video 60% + image 40% ── */}
        <section className="flex flex-col sm:flex-row px-6 sm:px-8 md:px-16 lg:px-24 py-4 md:py-8 lg:py-16">
          <div className="w-full sm:w-[60%] sm:pr-3 md:pr-5 mb-4 sm:mb-0">
            <video
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/2-CqgJkDEB.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
            />
          </div>
          <div className="w-full sm:w-[40%] sm:pl-3 md:pl-5">
            <img
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/2-RMr-Gkuu.png"
              alt="Kalpa product"
            />
          </div>
        </section>

        {/* ── SECTION 5: BRAND IDENTITY HEADING + FULL-WIDTH VIDEO ── */}
        <section>
          <div className="px-6 sm:px-8 md:px-16 lg:px-24">
            <h1 className="font-Poppins-Regular text-2xl md:text-3xl lg:text-4xl text-beetxt">
              • Brand Identity
            </h1>
            <h1 className="font-Poppins-Medium text-4xl md:text-5xl lg:text-6xl text-beetxt py-5 md:pb-14">
              Explore the Process
            </h1>
          </div>
          <div>
            <video
              className="w-full"
              src="/assets/3-BRNAbsHd.mp4"
              loop muted autoPlay playsInline
            />
          </div>
        </section>

        {/* ── SECTION 6: IDENTITY CARDS (white background) ── */}
        <section className="min-h-screen bg-white text-beeblack">
          {/* Card 01 — Identity → General View */}
          <div className="flex flex-col md:flex-row mb-0">
            <div className="w-full md:w-[45%]">
              <img
                src="/assets/3-BWEVtna8.jpg"
                alt="Kalpa identity general view"
                className="w-full h-auto md:h-[600px] object-cover"
              />
            </div>
            <div className="w-full md:w-[55%] py-10 sm:py-5 lg:py-14 px-8 lg:px-20 flex flex-col justify-center">
              <div className="flex-none">
                <span className="text-sm bg-[#EFEFEE] px-3 py-[10px] rounded-full font-medium text-beeblack">
                  01
                </span>
              </div>
              <h2 className="mt-2 mb-4 text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-Poppins-Medium tracking-tight py-2 sm:py-4">
                Identity <span className="text-yellow-400">→</span> General View
              </h2>
              <p className="text-beebg font-Poppins-Regular text-base md:text-lg">
                This design approach embraces simplicity, clean lines, and a focus on
                essential elements. It seeks to eliminate excessive ornamentation and
                unnecessary details, green and blue color used to create a calm and gentle
                atmosphere.
                <br /><br />
                The color palette is inspired by textures and colors of nature forms and
                helps to build a visually appealing and well-balanced design.
              </p>
            </div>
          </div>

          {/* Card 02 — Identity → Elements */}
          <div className="flex flex-col-reverse md:flex-row mb-0">
            <div className="w-full md:w-[45%] py-10 sm:pt-5 sm:pb-0 lg:pt-14 px-8 lg:px-20 flex flex-col justify-center">
              <div className="flex-none">
                <span className="text-sm bg-[#EFEFEE] px-3 py-[10px] rounded-full font-medium text-beeblack">
                  02
                </span>
              </div>
              <h2 className="mt-2 mb-2 lg:mb-4 text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-Poppins-Medium tracking-tight py-2 sm:py-4">
                Identity <span className="text-yellow-400">→</span> Elements
              </h2>
              <p className="text-beebg font-Poppins-Regular text-base md:text-lg">
                The Kalpa logo is a harmonious blend of symbols representing the essence of
                coconut oil. A drop at the heart of the design signifies the pure oil
                extracted with care. The sun radiates the promise of natural goodness in
                every drop. The coconut tree, a timeless emblem of purity and abundance,
                stands tall, symbolizing their commitment to quality and tradition. Together,
                these elements create a visual narrative that reflects the purity, freshness,
                and natural essence of Kalpa coconut oil.
              </p>
            </div>
            <div className="w-full h-full md:w-[55%]">
              <img
                src="/assets/4-E-FHjYiN.jpg"
                alt="Kalpa identity elements"
                className="w-full h-full md:h-[700px] lg:h-[680px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── SECTION 7: QUOTE 2 ── */}
        <section className="px-6 sm:px-8 md:px-14 lg:px-24 xl:px-32 relative">
          <h1
            style={{ lineHeight: "1.35" }}
            className="font-Poppins-Medium text-3xl md:text-4xl lg:text-6xl xl:text-7xl pt-4 md:pt-8 lg:pt-14 pb-12 md:pb-28 lg:pb-32 text-beetxt mx-auto inline-block"
          >
            <img className="w-8 md:w-14 lg:w-24 inline-block" src="/assets/quote1.png" alt="Opening Quote" />
            Bee concept<sup>®</sup> design team completed the development of the style with
            a functional brand{" "}
            <span className="relative inline-block">
              guideline.
              <img
                className="absolute w-8 md:w-14 lg:w-20 py-12 md:py-14 lg:py-[104px] -ml-8 md:-ml-14 lg:-ml-20"
                src="/assets/quote2.png"
                alt="Closing Quote"
                style={{ top: "-0.5rem", left: "100%" }}
              />
            </span>
          </h1>
        </section>

        {/* ── SECTION 8: COLOR ── */}
        <section className="sm:px-8 md:px-16 lg:px-24 relative">
          <h1 className="font-Poppins-Regular text-3xl px-6 sm:px-0 md:text-4xl lg:text-5xl xl:text-6xl text-beetxt absolute">
            color
          </h1>
          <img className="xl:h-screen w-full" src="/assets/5-4ObWZ0Ib.png" alt="Color palette" />
        </section>

        {/* ── SECTION 9: TYPEFACE ── */}
        <section className="px-6 sm:px-8 md:px-16 lg:px-24 py-5 md:py-8 lg:py-10 xl:py-14">
          <h1 className="font-Poppins-Regular text-2xl md:text-3xl lg:text-4xl text-beetxt">
            • Typeface
          </h1>
          <br />
          <div className="flex justify-between items-end">
            <h1 className="font-Poppins-Medium text-4xl md:text-5xl lg:text-6xl text-beetxt">
              Goku Stencil
            </h1>
            <Link
              to="/contact"
              className="bg-yellow-500 text-[10px] md:text-sm xl:text-base text-black font-Poppins-Regular px-2 md:py-2 md:px-5 xl:px-8 py-1 xl:py-3 rounded-full hover:bg-yellow-400 lg:mt-6 md:mt-4 mt-2 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
          <div className="md:flex sm:justify-between pt-4">
            <p className="text-beetxt font-Poppins-Regular text-sm sm:text-base lg:text-lg md:w-[55%]">
              The Goku Stencil font is a typeface inspired by the aesthetics of stencil
              designs and, potentially, the popular anime character Goku from Dragon Ball.
              It often features bold, clean lines and cut-out sections that give it a
              "stencil" effect, making it suitable for use in logos, posters, and designs
              requiring a strong, impactful look.
            </p>
            <img className="h-[12vh] md:h-[15vh] my-4 sm:py-0" src="/assets/abcdimg-CtfPcAFy.png" alt="Goku Stencil alphabet" />
          </div>
        </section>

        {/* ── SECTION 10: FULL-WIDTH VIDEO ── */}
        <section>
          <video className="w-full" src="/assets/6-OVBs2Fcg.mp4" loop muted autoPlay playsInline />
        </section>

        {/* ── SECTION 11: SPLIT — image 40% + video 60% ── */}
        <section className="flex flex-col sm:flex-row px-6 sm:px-8 md:px-16 lg:px-24 py-4 md:py-8 lg:py-14">
          <div className="w-full sm:w-[40%] sm:pr-3 md:pr-5 mb-4 sm:mb-0">
            <img
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/6-BQjEI5p2.jpg"
              alt="Kalpa product"
            />
          </div>
          <div className="w-full sm:w-[60%] sm:pl-3 md:pl-5">
            <video
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/4-CKalO5c7.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
            />
          </div>
        </section>

        {/* ── SECTION 12: FULL-WIDTH IMAGE ── */}
        <section className="w-full lg:h-screen relative">
          <img
            src="/assets/7-DMiFE4ys.jpg"
            alt="Kalpa full spread"
            className="object-cover w-full h-full"
          />
        </section>

        {/* ── SECTION 13: SPLIT — image 40% + image 60% ── */}
        <section className="flex flex-col sm:flex-row px-6 sm:px-8 md:px-16 lg:px-24 py-4 md:py-8 lg:py-14">
          <div className="w-full sm:w-[40%] sm:pr-3 md:pr-5 mb-4 sm:mb-0">
            <img
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/8-BFl-JCAI.jpg"
              alt="Kalpa product"
            />
          </div>
          <div className="w-full sm:w-[60%] sm:pl-3 md:pl-5">
            <img
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/9-CWKjS9Pd.jpg"
              alt="Kalpa product"
            />
          </div>
        </section>

        {/* ── SECTION 14: PROPS SLIDER 1 (black labels) ── */}
        <PropsSlider
          leftImage="/assets/left-iyToNRxE.jpg"
          rightImage="/assets/right-DNIY_5t5.jpg"
          centerIcon="/assets/center-DDUIb100.png"
          propsColor="black"
        />

        {/* ── SECTION 15: SPLIT — video 60% + image 40% ── */}
        <section className="flex flex-col sm:flex-row px-6 sm:px-8 md:px-16 lg:px-24 py-4 md:py-8 lg:py-14">
          <div className="w-full sm:w-[60%] sm:pr-3 md:pr-5 mb-4 sm:mb-0">
            <video
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/5-CmNW4mqX.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
            />
          </div>
          <div className="w-full sm:w-[40%] sm:pl-3 md:pl-5">
            <img
              className="w-full h-full md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover"
              src="/assets/10-D_mZtxlP.jpg"
              alt="Kalpa product"
            />
          </div>
        </section>

        {/* ── SECTION 16: PROPS SLIDER 2 (white labels) ── */}
        <PropsSlider
          leftImage="/assets/left2-BftT6uZc.jpg"
          rightImage="/assets/right2-DOMqYiTg.jpg"
          centerIcon="/assets/center-DDUIb100.png"
          propsColor="white"
        />

        {/* ── SECTION 17: THANKS ── */}
        <section className="text-center bg-beebg py-4 md:py-8 lg:py-10">
          <h1 className="font-Poppins-Black text-2xl md:text-3xl xl:text-5xl text-beetxt">
            THANKS
          </h1>
          <p className="font-Poppins-Medium text-xl md:text-2xl xl:text-4xl text-beetxt">
            To The Whole Kalpa Team!
          </p>
        </section>

        {/* ── SECTION 18: MORE GOOD STUFF ── */}
        <MoreGoodStuff />

      </main>

      <Footer />
    </div>
  );
}
