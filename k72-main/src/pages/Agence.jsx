import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: 'top 28%',
        end: 'top -70%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })

  return (
    <div className='parent w-full bg-[#f4f4f4] text-black overflow-x-hidden font-[font2]'>
      
      {/* --- Page 1: Content Section --- */}
      <div id='page1' className='relative w-full min-h-screen pt-10 pb-40'>
        
        <div className='relative z-10 flex justify-center items-center mt-10 mb-20 lg:mb-0'>
           <h1 className='text-[18vw] font-black uppercase leading-[0.8] tracking-tighter text-center'>
            Soixan7e <br /> Douze
           </h1>
        </div>

        <div 
          ref={imageDivRef} 
          className='absolute z-20 overflow-hidden lg:h-[450px] h-[350px] lg:w-[340px] w-[260px] top-[30%] left-1/2 -translate-x-1/2 lg:left-[25%] lg:translate-x-0 bg-gray-300'
        >
          <img 
            ref={imageRef} 
            className='h-full w-full object-cover grayscale contrast-110' 
            src={imageArray[0]} 
            alt="Team Member" 
          />
        </div>

        <div className='relative z-30 w-full flex justify-end px-6 lg:px-20'>
          <div className='lg:w-1/2 w-full mt-[50vh] lg:mt-[40vh] mb-[20vh] mix-blend-multiply'>
            <p className='text-3xl lg:text-5xl font-medium leading-snug tracking-tight'>
              <span className='inline-block w-20'></span>
              Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. 
              <br /><br />
              Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      {/* --- Page 2: Footer / Contact Section (Replicates K72 Footer) --- */}
      <div id='page2' className="bg-black text-[#f4f4f4] px-6 lg:px-12 py-20 lg:py-32">
        <div className="w-full border-b border-gray-700 pb-10 mb-10">
            {/* Large CTA Text */}
            <h2 className="text-[10vw] leading-[0.9] uppercase font-bold tracking-tighter">
              Parlons de <br /> votre projet.
            </h2>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full text-lg lg:text-xl font-light">
            {/* Address Block */}
            <div className="mb-10 lg:mb-0 space-y-1">
                <p>525 Av. Viger O - Suite 400</p>
                <p>Montréal, QC H2Z 1G6</p>
                <div className="pt-4 group cursor-pointer">
                    <span className="flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
                        → <a href="mailto:hello@k72.ca">hello@k72.ca</a>
                    </span>
                </div>
            </div>

            {/* Social / Links Block */}
            <div className="flex gap-10">
                <ul className="space-y-1">
                    <li className="hover:opacity-70 cursor-pointer">Facebook</li>
                    <li className="hover:opacity-70 cursor-pointer">Instagram</li>
                    <li className="hover:opacity-70 cursor-pointer">LinkedIn</li>
                </ul>
                <ul className="space-y-1 text-right lg:text-left">
                   <li className="opacity-50">©2024</li>
                </ul>
            </div>
        </div>
      </div>

    </div>
  )
}

export default Agence