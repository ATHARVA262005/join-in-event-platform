'use client'
import Image from "next/image"

const ExploreBtn = () => {
  return (
    <button id="explore-btn" type="button" className="mt-7 mx-auto" onClick={()=>console.log("button clicked")}>
        <a href="#events">Discover Events <Image src="/icons/arrow-down.svg" alt="arrow-down-emoji" width={24} height={24}/></a>
    </button>
  )
}

export default ExploreBtn