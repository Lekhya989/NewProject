export interface Slot {
  id: number;
  taxProfessionalId: number;
  startTime: Date;
  endTime: Date;
  isBooked: boolean;
  createdOn?: Date;
  updatedOn?: Date;
}