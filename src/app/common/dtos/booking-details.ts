export interface BookingDetailsDto {
  id: number;
  userId: number;
  slotId: number;
  userName?: string;
  bookedOn: Date;
  startTime: Date;
  endTime: Date;
  taxProfessionalName?: string;
  isApproved: boolean;
}
