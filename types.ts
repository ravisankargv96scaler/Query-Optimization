export enum Tab {
  FULL_SCAN = 'FULL_SCAN',
  INDEXING = 'INDEXING',
  QUERY_PLANNER = 'QUERY_PLANNER',
  SARGABILITY = 'SARGABILITY',
  MATERIALIZED_VIEWS = 'MATERIALIZED_VIEWS',
  QUIZ = 'QUIZ'
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
