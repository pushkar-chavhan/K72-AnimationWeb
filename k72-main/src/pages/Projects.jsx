import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

const Projects = () => {

  const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
    title1: 'Jean Coutu',
    title2: 'Widescape'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
    title1: 'Oka',
    title2: 'Opto'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
    title1: 'La Majeure',
    title2: 'Shelton'
  }]

  gsap.registerPlugin(ScrollTrigger)
  
  const container = useRef();

  useGSAP(function () {
    // Exact animation logic as requested
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 80%', // Adjusted slightly so it starts when visible
        end: 'top -150%',
        scrub: true,
        // markers: true 
      }
    })
  }, { scope: container })

  return (
    <div ref={container} className='w-full min-h-screen bg-[#f4f4f4] text-black'>
      
      {/* Header Section */}
      <div className='pt-32 px-4 lg:px-10 mb-24'>
        {/* Title */}
        <h2 className='font-[font2] text-[17vw] leading-[0.8] tracking-tighter uppercase font-black'>
          Projets
        </h2>
        
        {/* Filters Row (Crucial for K72 look) */}
        <div className='flex flex-wrap gap-8 mt-12 border-t border-gray-300 pt-5 text-sm lg:text-base font-bold uppercase tracking-wide'>
            <span className='border-b-2 border-black cursor-pointer'>Tous</span>
            <span className='opacity-40 hover:opacity-100 cursor-pointer transition-opacity'>Publicité</span>
            <span className='opacity-40 hover:opacity-100 cursor-pointer transition-opacity'>Design</span>
            <span className='opacity-40 hover:opacity-100 cursor-pointer transition-opacity'>Marque</span>
            <span className='opacity-40 hover:opacity-100 cursor-pointer transition-opacity'>Numérique</span>
        </div>
      </div>

      {/* Projects Grid Container */}
      <div className='lol w-full px-2 lg:px-4 pb-40 flex flex-col gap-4'>
        {projects.map(function (elem, idx) {
          return (
            /* The .hero class is animated by GSAP. 
               We add overflow-hidden so the "height: 100px" starting state clips the content.
            */
            <div key={idx} className='hero w-full lg:h-[80vh] h-[50vh] overflow-hidden bg-white'>
              {/* Inner container to ensure content stays full size while parent resizes */}
              <div className='h-full w-full flex lg:flex-row flex-col lg:gap-4 gap-2'>
                <ProjectCard 
                    image1={elem.image1} 
                    image2={elem.image2}
                    title1={elem.title1} // Assuming you might want to pass titles
                    title2={elem.title2}
                />
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Simple Footer */}
      <div className='flex justify-center pb-10 uppercase text-xs tracking-widest opacity-50'>
         © K72 2024
      </div>

    </div>
  )
}

export default Projects