import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

const Contact = () => {
  const container = useRef()

  // Simple entry animation
  useGSAP(() => {
    gsap.from('.reveal-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    })
  }, { scope: container })

  return (
    <div ref={container} className='w-full min-h-screen bg-black text-[#f4f4f4] pt-32 px-4 lg:px-10 pb-20'>
      
      {/* --- Header Section --- */}
      <div className='mb-24 border-b border-gray-800 pb-10'>
        <h1 className='reveal-text font-[font2] text-[17vw] leading-[0.8] tracking-tighter uppercase font-black'>
          Contact
        </h1>
      </div>

      {/* --- Content Grid --- */}
      <div className='flex flex-col lg:flex-row justify-between w-full'>
        
        {/* Left Column: General Info */}
        <div className='reveal-text lg:w-1/3 mb-16 lg:mb-0'>
           <p className='text-2xl lg:text-3xl font-light leading-snug mb-8'>
             Vous avez un projet en tête ou vous voulez simplement dire bonjour? On vous écoute.
           </p>
           <div className='uppercase text-sm tracking-widest opacity-60 mb-2'>Adresse</div>
           <p className='text-xl'>525 Av. Viger O - Suite 400<br/>Montréal, QC H2Z 1G6</p>
           <a 
             href="https://goo.gl/maps/xyz" 
             target="_blank" 
             rel="noreferrer" 
             className='inline-block mt-4 text-[#D3FD50] border-b border-[#D3FD50] pb-1 hover:opacity-70 transition-opacity'
           >
             Voir sur la carte
           </a>
        </div>

        {/* Right Column: Departments / Emails */}
        <div className='lg:w-1/2 flex flex-col gap-10'>
          
          {/* New Business */}
          <div className='reveal-text border-t border-gray-800 pt-6 group cursor-pointer hover:pl-4 transition-all duration-300'>
             <div className='flex justify-between items-end mb-2'>
                <h3 className='text-4xl font-bold uppercase'>Nouveaux Affaires</h3>
                <span className='opacity-0 group-hover:opacity-100 text-[#D3FD50] text-3xl transition-opacity'>→</span>
             </div>
             <a href="mailto:biz@k72.ca" className='text-xl opacity-60 hover:opacity-100 transition-opacity'>biz@k72.ca</a>
          </div>

          {/* Careers */}
          <div className='reveal-text border-t border-gray-800 pt-6 group cursor-pointer hover:pl-4 transition-all duration-300'>
             <div className='flex justify-between items-end mb-2'>
                <h3 className='text-4xl font-bold uppercase'>Carrières</h3>
                <span className='opacity-0 group-hover:opacity-100 text-[#D3FD50] text-3xl transition-opacity'>→</span>
             </div>
             <a href="mailto:jobs@k72.ca" className='text-xl opacity-60 hover:opacity-100 transition-opacity'>jobs@k72.ca</a>
          </div>

          {/* General Inquiries */}
          <div className='reveal-text border-t border-gray-800 pt-6 group cursor-pointer hover:pl-4 transition-all duration-300'>
             <div className='flex justify-between items-end mb-2'>
                <h3 className='text-4xl font-bold uppercase'>Général</h3>
                <span className='opacity-0 group-hover:opacity-100 text-[#D3FD50] text-3xl transition-opacity'>→</span>
             </div>
             <a href="mailto:hello@k72.ca" className='text-xl opacity-60 hover:opacity-100 transition-opacity'>hello@k72.ca</a>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Contact