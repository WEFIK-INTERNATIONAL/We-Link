import QRCode from 'qrcode';
import { SIZE } from './qr-draw';

/**
 * A QR code as hex, four cells per digit. The middle 7×7 cells are left
 * empty for a logo; level Q error correction covers the gap.
 * Text that does not fit makes the build fail.
 */
export const encode = (text: string) => {
  const { data } = QRCode.create(text, { version: 3, errorCorrectionLevel: 'Q' }).modules;
  const middle = (n: number) => Math.abs(n - 14) < 4;
  const cells = Array.from(data, (on, i) =>
    on && !(middle(i % SIZE) && middle((i / SIZE) | 0)) ? 1 : 0,
  ).join('');
  return cells.match(/.{1,4}/g)!.map((n) => parseInt(n.padEnd(4, '0'), 2).toString(16)).join('');
};
