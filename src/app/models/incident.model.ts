export interface Incident {
  id: string;
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved';
  timestamp: Date;
}
