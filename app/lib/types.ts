export type Resource =
  | 'stove-1'
  | 'stove-2'
  | 'oven-1'
  | 'oven-2'
  | 'microwave'
  | 'entire-kitchen';

export interface Student {
  id: string;
  name: string;
}

export interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  resource: Resource;
  date: string;        // YYYY-MM-DD
  startTime: string;   // HH:mm
  endTime: string;     // HH:mm
  duration: number;    // t.ex. 1 eller 3
  cleanlinessReported: boolean;
  wasClean?: boolean;
  reportedBookingId?: string | null;
}
