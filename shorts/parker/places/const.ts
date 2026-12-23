// Parker short · measures of the places that the takes need too (metres)
/** harbour: height of the quay, its edge */
export const QY = 2.4, EDGE = 3.3;
/** bridge: the spot on the carriage road where the toll booth stands */
export const RX = -243 + 52, TBX = RX - 5.6, TBZ = 8.9;
/** prison: back wall, its thickness; height of the snow in the yard */
export const BZ = -2.6, WT = 0.55;
export const yardY = (x: number, z: number) => Math.min(1, Math.max(0, (BZ - WT - z) / 1.5)) * (0.05 * Math.sin(x * 1.7 + z) + 0.04 * Math.sin(z * 2.3) + (Math.abs(x + 1.5) > 0.7 ? 0.09 : 0) + Math.max(0, -z - 13) * 0.12);
