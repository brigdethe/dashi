export type LeaveRequestState = 'requested' | 'approved' | 'declined' | 'cancelled';

export interface RoomType {
  id: string;
  displayName: string;
  rooms: number;
  freeTonight: number;
  pricePerNight: number;
}

export interface LeaveRequest {
  id: string;
  guest: string;
  room: string;
  nights: number;
  firstDay: string;
  lastDay: string;
  state: LeaveRequestState;
}

export interface Deposit {
  id: string;
  guest: string;
  method: 'Cash' | 'MoMo';
  amount: number;
  receivedOn: string;
}

export interface LeaveRequestDraft {
  roomTypeId: string;
  firstDay: string;
  lastDay: string;
  nights: number;
  guest: string;
}

export interface HotelDay {
  id: string;
  date: string;
  arrived: number;
  left: number;
  taken: number;
  received: number;
}

export interface RequestTimeAwayModel {
  roomTypes: RoomType[];
  requests: LeaveRequest[];
  deposits: Deposit[];
  historyDays: HotelDay[];
}
