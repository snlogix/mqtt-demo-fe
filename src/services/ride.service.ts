// src/services/ride.service.ts
import axios from 'axios';
import { buildRandomSuratRidePayload } from '../utils/ride.utils';

const API_BASE = 'https://testapi.liftor.in/api/rides';

/* -------------------------------------------------
   AXIOS INSTANCE (optional but recommended)
-------------------------------------------------- */

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

/* -------------------------------------------------
   BOOK RIDE
-------------------------------------------------- */
export const bookRide = async (token: string) => {
  try {
    console.log('🌐 [API] bookRide');
    console.log(token);
    const payload = buildRandomSuratRidePayload();

    console.log('🚕 Booking ride with payload:', payload);

    const res = await api.post('/book', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data.ride;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

/* -------------------------------------------------
   GET RIDE HISTORY
-------------------------------------------------- */

export const getRideHistory = async (token: string) => {
  try {
    console.log('🌐 [API] getRideHistory');

    const res = await api.get('/history', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('📦 [API] ride history response:', res.data);
    return res.data.rides; // expect array []
  } catch (error: any) {
    console.error('❌ [API] getRideHistory error:', error?.response || error);
    throw error;
  }
};

/* -------------------------------------------------
   GET RIDE DETAILS
-------------------------------------------------- */

export const getRideDetails = async (rideId: string, token: string) => {
  try {
    console.log('🌐 [API] getRideDetails:', rideId);

    const res = await api.get(`/details/${rideId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('📦 [API] ride details response:', res.data);
    return res.data.ride;
  } catch (error: any) {
    console.error('❌ [API] getRideDetails error:', error?.response || error);
    throw error;
  }
};
