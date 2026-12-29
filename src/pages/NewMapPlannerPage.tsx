import buildngs from  '../data/vanilla-buildings.json'; 
import arrow from '../assets/right_arrow.svg'
import Inspacter from '../component/Inspacter'; 
import  { useEffect, useMemo, useRef, useState } from 'react';
import type { selected_item } from '../types'; 
import fit_map_icon from '../assets/fit_map_icon.svg'
import separator from '../assets/separator.svg'
import rotate_icon from '../assets/rotate_icon.svg'
import Button from '../component/ButtonComp'
import delete_icon from '../assets/delete_icon.svg'
import redo_icon from '../assets/redo_icon.svg'
import undo_icon from '../assets/undo_icon.svg'
import save_icon from '../assets/save_icon.svg'
export default function NewMapPlannerPage(){  
    const [isVisible,setIsVisible] = useState<boolean>(true); 
    const [selected_item,setSelected_item] = useState<selected_item>(); 
    const [selected_category , setSelected_category] = useState<string>('Furniture'); 
    const [percent, setPercent] = useState<number>(100);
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
        itemREf.current?.scrollBy({left: 300, behavior: 'smooth'})
    }
    const itemREf = useRef<HTMLUListElement>(null);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const offscreenRef = useRef<OffscreenCanvas | null>(null);
    const workerRef = useRef<Worker | null>(null);
    const dprRef = useRef(1);

    useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
 
    const dpr = window.devicePixelRatio || 1;
    dprRef.current = dpr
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
    worker.postMessage({ type : "INIT", canvas: offscreenRef.current 
        ,dpr, scale : percent / 100 }, [offscreenRef.current]);
    return () => {
        worker.terminate();
        workerRef.current = null;
    };
    }, []);
    const handdleSetPercent = (upOrDown:boolean) =>{
        if(upOrDown && percent <200){
            setPercent((prev)=> prev = prev+10);
        }
        if(!upOrDown && percent >0){
            setPercent((prev)=> prev = prev-10);
        }
    }
    useEffect(() => {
        workerRef.current?.postMessage({
            type: "ZOOM",
            scale: percent / 100,
            dpr: 1,
        });
    }, [percent]);
    const placeItem = (item:selected_item) =>{
        workerRef.current?.postMessage({
            type : "PLACE",
            item : item
        })
    }
    const canvasOnMouseDown = (e:React.MouseEvent<HTMLCanvasElement>) =>{
        if(!canvasRef.current) return;
        console.log('mousedown')
        const rect = canvasRef.current?.getBoundingClientRect();
        workerRef.current?.postMessage({
            type : "POINTER_DOWN",
            axis : {
                x: (e.clientX - rect.left) * dprRef.current,
                y: (e.clientY - rect.top) * dprRef.current,
            }
        }) 
    }
    return(
        <div className='w-1440px'>
        {/* canvas */}
        <div className='relative'> 
            {/* 저장 */}
            <div className='flex flex-row w-211 h-14 absolute top-2 left-2 items-center bg-[#0F1115] border-1 border-[#2A2F3A] px-4 gap-2'>
                <div>
                    <p className='text-xs text-[#8D98A2]'>MAP SIZE</p>
                    <select className='text-[#EFF3F1] bg-[#0F1115]'>
                        <option value="100" selected>100 x 100</option>
                        <option value="200" >200 x 200</option>
                        <option value="300">300 x 300</option>
                        <option value="400">400 x 400</option>
                    </select>
                </div>
                <img src={separator} alt="separator" />
                <Button text={'Rotate  R'} fontSize={'text-base'} color={'#EFF3F1'} css={'px-3 gap-2'}>
                    <img src={rotate_icon} alt="rotate_icon" /> 
                </Button> 
                <Button text={'Delete'} fontSize={'text-base'} color={'#EFF3F1'} css={'px-3 gap-2'}>
                    <img src={delete_icon} alt="delete_icon" /> 
                </Button>
                <Button text={''} fontSize={'text-base'} color={'#EFF3F1'} css={'p-2'}>
                    <img src={redo_icon} alt="redo_icon" /> 
                </Button>
                <Button text={''} fontSize={'text-base'} color={'#EFF3F1'} css={'p-2'}>
                    <img src={undo_icon} alt="undo_icon" /> 
                </Button>
                <img src={separator} alt="separator" />
                <div className='absolute right-2'> 
                    <Button text={'Save Blueprint'} fontSize={'text-base'} color={'#10211E'} bgcolor={'#79C7B5'} css={'px-3 gap-2'}> 
                        <img src={save_icon} alt="save_icon" /> 
                    </Button>
                </div>
            </div>
            <canvas ref={canvasRef} className='w-full h-162' onMouseDown={canvasOnMouseDown}>
                캔버스
            </canvas> 
            <div className='absolute flex gap-3 text-[#AAB5BF] bottom-3 right-10'> 
                <button onClick={()=>handdleSetPercent(false)}>-</button>
                <p className='text-[#EFF3F1]'>{percent}%</p>
                <button onClick={()=>handdleSetPercent(true)}>+</button>
                <img src={fit_map_icon} alt="fit_map_icon" />
            </div>
        </div>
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
                                        placeItem(item)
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