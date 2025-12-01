import './Hero.css'

const Hero = ({bgimg}) => {
  return (
    <>
       <div className='hero'>
        <img src={bgimg} alt="Solar Panel" className='hero-img' />
        
        
       </div>
    </>
  )
}

export default Hero