export interface QuoteAnalysisResult {
  fairness: string;
  panelGrade: string;
  batterySuitability: string;
  redFlags: string[];
  verdict: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}
