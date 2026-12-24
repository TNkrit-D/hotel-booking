import { Pipe, PipeTransform } from '@angular/core';

const MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const DAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

/** '2026-12-24' -> 'พฤ. 24 ธ.ค. 2569' */
@Pipe({ name: 'thaiDate' })
export class ThaiDatePipe implements PipeTransform {
  transform(iso: string | null | undefined, withDay = true): string {
    if (!iso) return '-';
    const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const text = `${d} ${MONTHS[m - 1]} ${y + 543}`;
    return withDay ? `${DAYS[date.getDay()]} ${text}` : text;
  }
}
