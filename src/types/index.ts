type ThingDefRaw = {
  '@_Abstract'?: string | boolean;
  designationCategory?: string;
  defName?: string;
  label?: string;
  size?: string;
  rotatable?: boolean;
  uiOrder?: number;
  building? :building; 
};
type dataRaw = { 
  '@_Abstract'?: string | boolean; 
  designationCategory?: string;
  defName?: string;
  label?: string;
  size?: {w : string , h: string};
  rotatable?: boolean;
  uiOrder?: string;
  building? :building;
} 

type selected_item = Omit<dataRaw, "@_Abstract" | "designationCategory" | "building">;
 
 
type BuildingsByCategory = Record<string, selected_item[]>;

type Category = keyof BuildingsByCategory; // 사실상 string

type building = {
  paintable : boolean;
  deconstructible : boolean;
  claimable : boolean;
  neverBuildable : boolean;
  artificialForMeditationPurposes : boolean;
  isAirtight : boolean;
} 

export type {ThingDefRaw,dataRaw,building,selected_item,Category,BuildingsByCategory}