import QRCode from 'qrcode';

/**
 * A QR code as hex, four squares per digit. The middle is left empty for a
 * logo; level Q error correction covers the gap. Version 3 is the smallest
 * used: in anything smaller the gap would be too big a part of the code.
 */
export const encode = (text: string) => {
  const make = (version?: number) => QRCode.create(text, { errorCorrectionLevel: 'Q', version });
  let code;
  try {
    code = make(3);
  } catch {
    code = make(); // Too long for version 3: take the next one that fits.
  }
  const { data, size } = code.modules;
  const middle = (n: number) => Math.abs(n - (size - 1) / 2) < size * 0.115;
  const bits = Array.from(data, (on, i) => (on && !(middle(i % size) && middle(Math.floor(i / size))) ? 1 : 0)).join('');
  return bits.match(/.{1,4}/g)!.map((four) => parseInt(four.padEnd(4, '0'), 2).toString(16)).join('');
};
