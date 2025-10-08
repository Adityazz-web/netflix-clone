import React, { useState, useEffect } from 'react'
import "./Home.css"
import Navbar from '../../Components/Navbar/Navbar'
import hero_banner from "../../assets/assets/hero_banner.jpg"
import hero_title from "../../assets/assets/hero_title.png"
import play_icon from "../../assets/assets/play_icon.png"
import info_icon from "../../assets/assets/info_icon.png"
import TitleCards from '../../Components/TtitleCards/TitleCards'
import Footer from '../../Components/Footer/Footer'

// Array of hero movies/shows
const heroMovies = [
  {
    banner: "https://occ-0-115-114.1.nflxso.net/dnm/api/v6/X194eJsgWBDE2aQbaNdmCXGUP-Y/AAAABTCcdhoZTOLpTqYmMjshBnp_d126vg3hViz9TBOgxy9HK-4Lf6m7l7lMqkFXp9Pq8i0YVHUPFNmFf1sfNGQ-t-OSl_b0nngP81xxa7DuP2592nQrTqIVB38yWtx_fg.jpg?r=319",
    titleImg: "",
    description: "A hero discovers an ancient secret and fights to protect the city.",
    trailer: "https://www.youtube.com/watch?v=80dqOwAOhbo"
  },
  {
    banner: "https://images.wallpapersden.com/image/download/stranger-things-banner_bGltaG6UmZqaraWkpJRnamtlrWZlbWU.jpg",
    titleImg: "",
    description: "Stranger Things: When a young boy vanishes, a small town uncovers a mystery.",
    trailer: "https://www.youtube.com/watch?v=mnd7sFt5c3A"
  },
  {
    banner: "https://wallpapercave.com/wp/wp7241840.png",
    titleImg: "",
    description: "Money Heist: A criminal mastermind plans the biggest heist in history.",
    trailer: "https://www.youtube.com/watch?v=TFJwUwnShnA"
  },
  {
    banner: "https://gfx.videobuster.de/archive/v/cyzrSOGuw8lAB_mSRjb1G1Qcz0lMkawtCUyRjA1JTJGaW1hmSUyRmpwZWclMkY3YWXXMGQ1YWRiYmamujVk0fTGZu7mMDUuanBnJnI9aKYwMA/wednesday-staffel-1-wallpaper.jpg",
    titleImg: "",
    description: "Wednesday Addams investigates a murder spree while making new friends and foes.",
    trailer: "https://www.youtube.com/watch?v=Di310WS8zLk"
  },
  {
    banner: "https://pcbuildsonabudget.com/wp-content/uploads/2016/01/the-witcher-3-wild-hunt-banner.png",
    titleImg: "",
    description: "The Witcher: A monster hunter struggles with destiny and moral dilemmas in a turbulent world.",
    trailer: "https://www.youtube.com/watch?v=ndl1W4ltcmg"
  },
  {
    banner: "https://9meters.com/wp-content/uploads/the-queens-gambit.webp",
    titleImg: "",
    description: "The Queen's Gambit: A young chess prodigy fights personal demons while pursuing greatness.",
    trailer: "https://www.youtube.com/watch?v=oZn3qSgmLqI"
  },
  {
    banner: "https://www.cultjer.com/img/ug_photo/2014_11/5355820141110055343.jpg",
    titleImg: "",
    description: "Breaking Bad: A chemistry teacher turns to making meth to secure his family's future.",
    trailer: "https://www.youtube.com/watch?v=HhesaQXLuRY"
  },
  {
    banner: "https://images.wallpapersden.com/image/download/tom-ellis-new-lucifer-morningstar_bGxnbmWUmZqaraWkpJRmbmdlrWZlbWU.jpg",
    titleImg: "",
    description: "Lucifer: The devil relocates to Los Angeles and helps solve crimes while seeking redemption.",
    trailer: "https://www.youtube.com/watch?v=X4bF_quwNtw"
  },
  {
    banner: "https://flxt.tmsimg.com/assets/p21865553_b_h9_aa.jpg",
    titleImg: "",
    description: "The Umbrella Academy: Estranged siblings with extraordinary powers reunite to stop an apocalypse.",
    trailer: "https://www.youtube.com/watch?v=0DAmWHxeoKw"
  }
];



const Home = () => {
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    // Pick a random movie on refresh
    const randomMovie = heroMovies[Math.floor(Math.random() * heroMovies.length)];
    setHeroData(randomMovie);
  }, []);

  if (!heroData) return null; // Prevent rendering before state is set

  return (
    <div className='home'>
      <Navbar />
      <div className="hero">
        <img src={heroData.banner} alt="" className='banner-img'/>
        <div className="hero-caption">
          {heroData.titleImg && <img src={heroData.titleImg} alt="" className='caption-img' />}
          <p>{heroData.description}</p>

          <div className="hero-btn">
            {/* <button className='btn'><img src={play_icon} alt="" />Play</button> */}
            <button 
              className='btn' 
              onClick={() => window.open(heroData.trailer, "_blank")}
            >
              <img src={play_icon} alt="" />
              Play
            </button>

            <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
          </div>

          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category = {"top_rated"}/>
        <TitleCards title={"Only on Netflix"} category = {"popular"}/>
        <TitleCards title={"Upcoming Movies"} category = {"upcoming"}/>
        <TitleCards title={"Top picks for you"} category = {"now_playing"}/>
      </div>
      <Footer />
    </div>
  )
}

export default Home
