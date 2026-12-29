import Button from "./ButtonComp.tsx";
import upload_icon from '../assets/upload.svg'
import mark_icon from '../assets/Brandmark.svg'
import { useRef } from "react";

import {loadXml} from '../xmlParser.ts'
export default function Header(){
        const change = function(e:React.ChangeEvent<HTMLInputElement>){
        if(e.target.files)
        loadXml(e.target.files); 
    }
    const fileInputRef = useRef<HTMLInputElement>(null);
    return(
        <header className="w-full h-[72px] px-6 gap-3 bg-[#0F1115] flex items-center border-b-2 border-[#2A2F3A]">
            <div className="flex items-center gap-[12px]"> 
                    <img src={mark_icon} alt="mark_icon" 
                        className="w-[24px] h-[24px]"
                    />  
                <div className="flex flex-col w-[200px]"> 
                    <h1 className="text-[22px] text-[#EFF3F1] font-bold">RIMMAP</h1>
                    <h2 className="text-[11px] text-[#8D98A2] font-semibold">COLONY PLANNER</h2>
                </div>
            </div>
            <nav className="flex h-[72px] grow h border-b border-white/10 px-6 gap-12">
                <a
                    href="/planner"
                    className={`relative flex h-full items-center  px-1 text-sm font-medium 
                        ${window.location.pathname == '/' || window.location.pathname == '/planner' 
                        ? 'text-white border-b-2 border-[#79C7B5]' : 'text-slate-400'} `} 
                >
                    New Map Planner
                </a>
                <a
                    href="/blueprints" className={`relative flex h-full items-center  px-1 text-sm font-medium 
                        ${window.location.pathname == '/blueprints' 
                        ? 'text-white border-b-2 border-[#79C7B5] text-white' : 'text-slate-400'} `} 
                >
                    Saved Blueprints
                </a>
            </nav>
            <div className="w-48 h-[40px]">
                <Button 
                    text={'Import Mod XMl'} 
                    fontSize={'text-sm'} 
                    color={'#EFF3F1'}
                    css={'px-3 gap-2'}
                    onClick={() => fileInputRef.current?.click()}
                    >
                    <img src={upload_icon} alt="upload_icon" 
                        className="w-4 h-4"
                    /> 
                      
                </Button>
                <input 
                        type="file" accept='.xml' onChange={change}
                        className="hidden"
                        webkitdirectory="" 
                        multiple
                        ref={fileInputRef}
                    />
            </div>
        </header>
    )
}