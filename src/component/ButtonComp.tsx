import type { ReactNode } from "react"
export default function Button({children,text,fontSize,
    bgcolor ='#20242D',
    color,css,onClick}:{children:ReactNode,text:string,fontSize:string|number, bgcolor?:string,css?:string,color:string,onClick?:()=>void}){
    return(
        <button 
            className={`bg-[${bgcolor}] rounded-[6px] stroke-[#2A2F3A] stroke-1
            flex justify-center items-center    
            ${fontSize} text-[${color}]
            ${css}
            h-10 
        `} 
            onClick={onClick}
        > 
            {children}
            {text}
        </button>
    )
}