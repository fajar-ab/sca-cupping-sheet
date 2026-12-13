export type CupState = 'none' | 'pass' | 'fail';

export type DefectType = 'taint' | 'fault' | null;

export interface CuppingSample {
  id: string;
  sampleNo: string;
  roastLevel: number | null; // 1 (Light) to 5 (Dark)
  fragranceAroma: number | null; // 6.00 - 10.00
  dryIntensity: number | null; // 1 - 5
  breakIntensity: number | null; // 1 - 5
  qualitiesLine1: string;
  qualitiesLine2: string;
  flavor: number | null; // 6.00 - 10.00
  aftertaste: number | null; // 6.00 - 10.00
  acidity: number | null; // 6.00 - 10.00
  acidityIntensity: number | null; // 1 (Low) - 5 (High)
  body: number | null; // 6.00 - 10.00
  bodyLevel: number | null; // 1 (Thin) - 5 (Heavy)
  uniformityCups: [CupState, CupState, CupState, CupState, CupState];
  balance: number | null; // 6.00 - 10.00
  cleanCupCups: [CupState, CupState, CupState, CupState, CupState];
  sweetnessCups: [CupState, CupState, CupState, CupState, CupState];
  overall: number | null; // 6.00 - 10.00
  defectType: DefectType;
  defectCups: number;
  defectIntensity: number;
  notes: string;
}

export interface CuppingSession {
  id: string;
  name: string;
  date: string;
  tableNo: string;
  samples: CuppingSample[];
  updatedAt: string;
}
