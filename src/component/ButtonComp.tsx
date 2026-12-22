import type { ReactNode } from "react"
export default function Button({children,text,fontSize,color,onClick}:{children:ReactNode,text:string,fontSize:string|number,color:string,onClick?:()=>void}){
    return(
        <button 
            className={`bg-[#20242D] rounded-[6px] stroke-[#2A2F3A] stroke-1
            flex justify-center items-center    
            ${fontSize} text-[${color}]
            h-full
            px-4 gap-2
        `} 
            onClick={onClick}
        > 
            {children}
            {text}
        </button>
    )
}