export interface AnalysisResult {
  revisionNotes: string;
  expectedQuestions: string;
  topicBreakdown: string;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface UploadedFile {
  id: string;
  data: string; // Base64 string
  mimeType: string;
  name: string;
}
