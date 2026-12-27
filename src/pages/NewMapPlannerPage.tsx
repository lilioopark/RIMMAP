import buildngs from  '../data/vanilla-buildings.json'; 
import arrow from '../assets/right_arrow.svg'
import Inspacter from '../component/Inspacter'; 
import  { useEffect, useMemo, useRef, useState } from 'react';
import type { selected_item } from '../types'; 
export default function NewMapPlannerPage(){  
    const [isVisible,setIsVisible] = useState<boolean>(true); 
    const [selected_item,setSelected_item] = useState<selected_item>(); 
    const [selected_category , setSelected_category] = useState<string>('Furniture'); 
    const onCick = (item:selected_item) =>{ 
        setIsVisible(true);
        setSelected_item(item)
    }
    const handdleOnClick = (key:string)=>{
        setSelected_category(key)
    }
    useEffect(() => {
        if (!isVisible) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsVisible(false);
        }; 
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isVisible]);
    const data = 
    useMemo(()=>Object.entries(buildngs).find(([category]) => category === selected_category)?.[1] ?? [] ,[selected_category]);
    const scrollItem = () =>{
        console.log(itemREf) 
        itemREf.current?.scrollBy({left: 300, behavior: 'smooth'})
    }
    const itemREf = useRef<HTMLUListElement>(null);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const offscreenRef = useRef<OffscreenCanvas | null>(null);
    const workerRef = useRef<Worker | null>(null);

    useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
 
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    // 1. 메인 스레드에서 미리 물리 해상도 크기 설정
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    // 1. 캔버스 제어권은 생애 주기 동안 단 한 번만 이전
    if (!offscreenRef.current) {
        offscreenRef.current = canvas.transferControlToOffscreen();
    }

    // 2. 워커 생성 및 기존 OffscreenCanvas 전달
    const worker = new Worker(new URL("../api/worker.ts", import.meta.url), {
        type: "module",
    });
    workerRef.current = worker;

    worker.postMessage({ canvas: offscreenRef.current ,dpr }, [offscreenRef.current]);

    return () => {
        worker.terminate();
        workerRef.current = null;
    };
    }, []);
    return(
        <div>
        {/* canvas */}
        <canvas ref={canvasRef} className='w-full h-162'>
            캔버스
        </canvas>
        {/* inspacter */}
        {
            isVisible && selected_item ? <Inspacter selected_item = {selected_item}></Inspacter> : <></>
        } 
        {/* docs */}
        <div className='flex flex-col w-full h-60 px-6 gap-2 bg-[#181B22] border-t-1 border-[#2A2F3A]'>
            <div className='flex text-xs gap-6 mt-2'>
                <p className='text-[#8D98A2] font-bold'>ARCHITECT</p>
                <p className='text-[#AAB5BF]'>Choose a category, then select a building to place</p>
            </div>
            <div> 
                <ul className='flex gap-6 text-base font-medium text-[#8D98A2]'>
                    { 
                        Object.keys(buildngs).map((key,index)=>{
                            return(
                                <li onClick={()=> handdleOnClick(key)} key={index}>{key}</li> 
                            )
                        })
                    }
                </ul>
                <div className='flex justify-end-safe items-center gap-2 mr-3' onClick={scrollItem}> 
                    <p className='text-[#8D98A2]'>Scroll to browse</p>
                    <img src={arrow} alt="arrow" />
                </div>
                <p className='text-[#AAB5BF] font-semibold mb-3'>{data.length.toString().padStart(2, "0")} BUILDINGS</p>
                <ul ref={itemREf} className='flex overflow-x-auto scrollbar-none gap-3'> 
                    {  
                        data.map((item,index)=>{
                            return(  
                                <li className="w-32 shrink-0 p-3 rounded-lg border border-[#2A2F3A] bg-[#1D2129]" title={item.label} key={index}
                                    onClick={() => {
                                        onCick(item)
                                    }}
                                >
                                    <span className="inline-block px-1.5 py-0.5 text-xs rounded bg-[#292F36] text-[#9BA3B0]">
                                        {item.size['w'] + ' x ' + item.size['h']}
                                    </span>
                                    <p className="mt-2 text-sm font-medium text-white truncate">
                                        {item.label}
                                    </p>
                                </li>
                            )
                        }) 
                    }
                </ul>
            </div>
        </div>
        </div>
    )
}