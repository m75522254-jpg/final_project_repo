import NavBar from "@/components/NavBar";
import SpaceScene from "@/components/SpaceScene";
export default function resources(){
 return(
   <div className="relative">
   <NavBar/>
    <SpaceScene/>
   <div className=" glass sticky px-10  rounded mx-40 mt-30 mb-5 overflow-y-scroll h   scrollbar-hide">
       <h2 className="text-white text-3xl text-center mt-10 font-bold">NASA Data & Resources</h2>
      <p className="text-white text-left  text-3xl leading-11  ">
<br/><a target="_blank"  href='https://science.nasa.gov/heliophysics/focus-areas/space-weather/' className="text-cyan-400">NASA Space Weather Website</a>: This page provides a general overview of what space weather is and why it is important, as well as the work that the NASA Space Weather Program is doing to support end-user communities impacted by space weather events.

<br/> <a target="_blank" href="https://science.nasa.gov/sun/solar-storms-and-flares/" className="text-cyan-400">Solar Storms and Flares</a> : This page explains many of the varying space weather phenomena at a high level, including solar flares and coronal mass ejections (CMEs); it also explains the solar activity cycle.

<br/> <a target="_blank" href="https://www.weather.gov/media/nws/Results-of-the-First-National-Survey-of-User-Needs-for-Space-Weather-2024.pdf" className="text-cyan-400">Results of the First National Survey of User Needs for Space Weather (NASA resource)</a>: This document presents the findings of the 2024 Space Weather Advisory Group (SWAG) User Needs Survey, the culmination of an extensive interview process designed to identify the precise needs of diverse end-users across various industries.

<br/> <a target="_blank" href="https://science.nasa.gov/space-weather-centers-of-excellence/" className="text-cyan">Space Weather Centers of Excellence</a> : This page highlights the three individual projects that comprise NASA’s Space Weather Centers of Excellence, each focused on mitigating impacts of space weather on our assets in space.

<br/> <a target="_blank" href="https://science.nasa.gov/wp-content/uploads/2020/01/hpd-fleet-chart-jan-2024.jpg" className="text-cyan-400">NASA Heliophysics Fleet</a>: This resource provides a visual representation of the current NASA Heliophysics mission fleet.

<br/> <a target="_blank" href="https://www.swpc.noaa.gov/" className="text-cyan-400">National Oceanic and Atmospheric Administration (NOAA) Space Weather Prediction Center</a>: This is a web page from the NOAA Space Weather Prediction Center (SWPC), a close partner of the NASA Space Weather Program. This page provides forecasts and data on space weather phenomena, crucial for mitigating impacts on industries and technology.

<br/> <a target="_blank" href="https://svs.gsfc.nasa.gov/12593/" className="text-cyan-400">Human Activity Impacted Space Weather</a>: This video argues that human actions, particularly those during World War II, have historically impacted the space environment and, consequently, space weather.

<br/> <a target="_blank" href="https://svs.gsfc.nasa.gov/12640/" className="text-cyan-400">How Solar Flares Affect Earth</a>: This video provides an explanation of how solar flares impact Earth.

<br/> <a target="_blank" href="https://svs.gsfc.nasa.gov/10959/" className="text-cyan-400">NASA | Scientists Answer Top Space Weather Questions, Part I & 2</a>: These videos answer many common questions about space weather and its impacts.

<br/> <a target="_blank" href="https://svs.gsfc.nasa.gov/11179/" className="text-cyan-400">Space Weather Vocabulary</a>: This video defines many space weather terms, including coronal mass ejection, solar wind, and solar flare.

<br/> <a target="_blank" href="https://www.goes-r.gov/multimedia/space-weather.html" className="text-cyan-400">Five Things: Space Weather</a>: This NOAA resource offers further information on space weather phenomena and work being done to observe and measure space weather events.

NASA Spacecraft Track Solar Storms From Sun to Earth: This video explains how NASA spacecraft have successfully tracked space weather events from their origin on the Sun to their impacts on Earth.

<br/> <a target="_blank" href="https://www.youtube.com/watch?v=oOXVZo7KikE" className="text-cyan-400">X-Class: A Guide to Solar Flares</a>: This video provides information on what solar flares are and why they are important.
<h3>

Space Agency Partner Resources
</h3>
Canadian Space Agency (CSA)

<br/> <a target="_blank" href="https://www.spaceweather.gc.ca/index-en.php" className="text-cyan-400">Space Weather Canada</a>: A resource on space weather where users can find current conditions, access data and services, and learn more about space weather.

<br/> <a target="_blank" href="https://www.asc-csa.gc.ca/eng/sciences/space-weather.asp" className="text-cyan-400">Space Weather over Canada</a>: An information page about the importance of space weather forecasting and its impact on technology and daily life.

Brazilian Space Agency (AEB)

<br/> <a target="_blank" href="https://www2.inpe.br/climaespacial/portal/pt/" className="text-cyan-400">Brazilian Space Weather Study and Monitoring Program (EMBRACE)</a>: The EMBRACE Program (Estudo e Monitoramento Brasileiro do Clima Espacial) provides real-time data and scientific analyses on space weather phenomena affecting the Earth’s environment. The platform integrates measurements from ground-based observatories and satellite data, including geomagnetic indices, ionospheric parameters, solar radiation, and solar wind conditions. These data support forecasting and monitoring of events like geomagnetic storms and ionospheric disturbances. All information is publicly available through an interactive platform that includes visualization tools, historical archives, and forecasting models
      </p>
</div>
   </div>
    
 );
};