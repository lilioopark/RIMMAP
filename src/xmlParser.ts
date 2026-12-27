// 번들러(Vite, Webpack 등)를 사용할 경우:
import { XMLParser } from 'fast-xml-parser'; 
import type {ThingDefRaw,dataRaw,BuildingsByCategory} from '../src/types/index.ts'
const options = {
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  stopNodes: [
    "comps",
    "graphicData",
    "statBases",
    "costList",
    "description",
  ],
};

function saveJsonFile(data: unknown, fileName = 'vanilla-buildings.json') {
  //객체를 json으로 변환
  const jsonStr = JSON.stringify(data, null, 2);
  //변환한걸 json 파일로 저장
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // 3. 다 썼으니 임시 URL 해제 (Blob 메모리 회수 대상이 됨)
  URL.revokeObjectURL(url);
}

const toSize = (raw: string) => {
  const [w, h] = raw.replace(/[()\s]/g, '').split(',');
  return {w : w , h : h};
};

async function loadXml(files:FileList) {
  const data:BuildingsByCategory = {};
  const fileArr = Array.from(files).filter(f=>f.name.toLowerCase().endsWith('.xml'));
  for(const f of fileArr){ 
    const xmlText = await f.text();
    const parser = new XMLParser(options);
    const jsonObj = parser.parse(xmlText);
    //defs의 ThingDef 가 있으면 건축물임
    const rawThingDefs = jsonObj?.Defs?.ThingDef;
    //Array.isArray << 이게 배열이냐
    const thingDefs: ThingDefRaw[] = Array.isArray(rawThingDefs)
      ? rawThingDefs //배열이면 여러개 이니깐 그대로 통과
      : rawThingDefs && typeof rawThingDefs === 'object'
        ? [rawThingDefs]
        : [];
      //배열이 아니고 타입이 오브젝트면 배열로 하고 아니면 빈배열
    if (thingDefs.length === 0) continue; // 빈 배열이면 원하는게 아니므로 종료
    
    thingDefs
      .filter((item) => {
        if (!item || typeof item !== 'object') return false;
        const isAbstract =
          String(item['@_Abstract'] ?? '').toLowerCase() === 'true'; //추상(상위) 설치 못하는건지 확인
        const hasDefName =
          item.defName !== undefined &&
          item.defName !== null && 
          String(item.defName).trim() !== ''; //이름이 있는지 확인
        const isNeverBuildable = item.building?.neverBuildable //설치 불가능한가? true면 불가능 
        return !isAbstract && hasDefName && !isNeverBuildable; //추상이 아니면서 이름이 있으면 통과
      })
      .forEach(
        ({defName, label = '', size = '(1,1)',rotatable,designationCategory,uiOrder}) => {
          if (typeof designationCategory === 'string') {  
            (data[designationCategory] ??= []).push({defName,label,size : toSize(size),rotatable,uiOrder : uiOrder?.toString()});
          }
        }
      );
  }  
  saveJsonFile(data, 'vanilla-buildings.json');
  return data;
}

export {loadXml} 