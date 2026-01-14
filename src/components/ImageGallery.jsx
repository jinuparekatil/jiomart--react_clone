import React, { useState } from 'react'

function ImageGallery({images}) {
    const [active,setActive] = useState(0); 
  return (
    <div>
        <img src={images[active]} alt="product" className="w-full h-96 object-contain  rounded-lg mb-4"
    />
        <div className='flex gap-3'>
            {images.map((image,index)=>(
                <img key={index} src={image} alt='thumb' onClick={()=> setActive(index)} 
                className={`w-20 h-20 object-contain border rounded cursor-pointer ${index === active ? "border-[#09435f]":"border-white"}`}/>
            ))}
        </div>
    </div>
  )
}

export default ImageGallery