import { PriceBreakdown } from './models';

export const SERVICE_RATE = 0.1;
export const VAT_RATE = 0.07;

export function calcPrice(pricePerNight: number, nights: number): PriceBreakdown {
  const subtotal = pricePerNight * nights;
  const serviceCharge = Math.round(subtotal * SERVICE_RATE);
  const vat = Math.round((subtotal + serviceCharge) * VAT_RATE);
  return { nights, subtotal, serviceCharge, vat, total: subtotal + serviceCharge + vat };
}
