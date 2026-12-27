import close_icon from '../assets/close_icon.svg'
import interaction from '../assets/Interaction_legend.svg'
import type {selected_item} from '../types/index.ts'
export default function inspacter({selected_item} : {selected_item :selected_item}){
    const x =  selected_item.size?.w ??  ''
    const y =  selected_item.size?.h ?? ''
    const tableData = {
        "Name" : selected_item.label,
        "Size" : `${x} x ${y} Tiles`,
        "Rotatable" : selected_item.rotatable ? 'Yes' : 'No'
    };
    return(
        <div className="absolute top-[72px] right-0
                        flex flex-col 
                        w-fit h-162 bg-[#181B22] 
                        p-6 gap-3 border-l-1 border-[#2A2F3A]">
            <div className='flex justify-between'>
                <p className="text-[#8D98A2] font-semibold">INSPECTOR</p>
                <img src={close_icon} alt="close_icon" />
            </div>
            <h1 className='text-[24px] text-[#EFF3F1] font-semibold'>Selected building</h1>
            <div className='w-full h-28 bg-[#141C1D] border-1 border-[#2A2F3A]'>
                미리보기
            </div>
            <h2 className='text-[20px] text-[#EFF3F1] font-semibold'>Electric stove</h2>
            <hr className='border border-[#2A2F3A]'/>
            <table>
                <thead>
                    <tr>
                        <td className='text-[20px] text-[#EFF3F1] font-semibold'>Electric stove</td>
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    {
                        Object.entries(tableData).map(([key,value])=>{
                            return(
                                <tr> 
                                    <td className='text-[#8D98A2]'>{key}</td>
                                    <td className='text-[#EFF3F1] font-medium'>{value}</td> 
                                </tr> 
                            )
                        })
                    }
               
                </tbody>
            </table>           
             
            <hr className='border border-[#2A2F3A]'/> 
            <p className='text-[#8D98A2] font-bold'>INTERACTION CELL</p> 
            <div className='flex items-center gap-3'> 
                <img src={interaction} alt="interaction" />  
                <p className='text-[14px] text-[#EFF3F1]'>Shown on canvas</p>  
            </div>
            <p className='text-[#8D98A2]'>Colonists interact from this tile.</p>
            <hr className='border border-[#2A2F3A]'/> 
            <p className='text-[#AAB5BF]'>ESC  Deselect</p>
        </div>
    )
}