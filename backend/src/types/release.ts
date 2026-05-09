export type EntryType = 'Feature' | 'Fix' | 'Breaking';
export interface ReleaseEntry {
  id: string;
  version: string;
  type: EntryType;
  title: string;
  content: string;
  date: string;
}