import type { RequestTimeAwayModel } from './requestTimeAwayTypes';

export const REQUEST_TIME_AWAY_FIXTURE: RequestTimeAwayModel = {
  roomTypes: [
    { id: 'standard', displayName: 'Standard', rooms: 3, freeTonight: 1, pricePerNight: 380 },
    { id: 'junior-suite', displayName: 'Junior Suite', rooms: 3, freeTonight: 0, pricePerNight: 350 },
    { id: 'master', displayName: 'Master', rooms: 5, freeTonight: 1, pricePerNight: 450 },
  ],
  requests: [
    { id: 'booking-adwoa', guest: 'Adwoa Baidoo', room: '201', nights: 2, firstDay: '2026-12-25', lastDay: '2026-12-27', state: 'approved' },
    { id: 'booking-ama', guest: 'Ama Konadu', room: '203', nights: 2, firstDay: '2026-12-26', lastDay: '2026-12-28', state: 'requested' },
    { id: 'booking-esi', guest: 'Esi Mensima', room: '102', nights: 2, firstDay: '2026-12-28', lastDay: '2026-12-30', state: 'requested' },
  ],
  deposits: [
    { id: 'deposit-adwoa', guest: 'Adwoa Baidoo', method: 'MoMo', amount: 380, receivedOn: '2026-12-25' },
    { id: 'deposit-abena', guest: 'Abena Owusu', method: 'Cash', amount: 350, receivedOn: '2026-12-25' },
    { id: 'deposit-efua', guest: 'Efua Nyarko', method: 'MoMo', amount: 450, receivedOn: '2026-12-24' },
  ],
  historyDays: [
    { id: 'day-2026-12-25', date: '2026-12-25', arrived: 2, left: 0, taken: 5, received: 2344 },
    { id: 'day-2026-12-24', date: '2026-12-24', arrived: 2, left: 1, taken: 3, received: 800 },
    { id: 'day-2026-12-23', date: '2026-12-23', arrived: 1, left: 0, taken: 2, received: 700 },
    { id: 'day-2026-12-22', date: '2026-12-22', arrived: 1, left: 1, taken: 1, received: 450 },
    { id: 'day-2026-12-21', date: '2026-12-21', arrived: 1, left: 0, taken: 1, received: 450 },
    { id: 'day-2026-12-20', date: '2026-12-20', arrived: 0, left: 1, taken: 0, received: 0 },
    { id: 'day-2026-12-19', date: '2026-12-19', arrived: 1, left: 1, taken: 1, received: 380 },
    { id: 'day-2026-12-18', date: '2026-12-18', arrived: 1, left: 0, taken: 1, received: 350 },
    { id: 'day-2026-12-17', date: '2026-12-17', arrived: 0, left: 1, taken: 0, received: 0 },
    { id: 'day-2026-12-16', date: '2026-12-16', arrived: 1, left: 1, taken: 1, received: 350 },
    { id: 'day-2026-12-15', date: '2026-12-15', arrived: 1, left: 1, taken: 1, received: 450 },
    { id: 'day-2026-12-14', date: '2026-12-14', arrived: 1, left: 0, taken: 1, received: 380 },
    { id: 'day-2026-12-13', date: '2026-12-13', arrived: 0, left: 1, taken: 0, received: 0 },
    { id: 'day-2026-12-12', date: '2026-12-12', arrived: 1, left: 1, taken: 1, received: 450 },
    { id: 'day-2026-12-11', date: '2026-12-11', arrived: 1, left: 1, taken: 1, received: 380 },
    { id: 'day-2026-12-10', date: '2026-12-10', arrived: 1, left: 1, taken: 1, received: 350 },
  ],
};
