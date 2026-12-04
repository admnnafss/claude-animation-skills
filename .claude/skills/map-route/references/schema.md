# Schema & Design Tokens — `/map-route`

## TypeScript Props (`src/lib/types.ts`)
```ts
export interface MapRouteProps {
  originLabel: string;       // Titik awal, misal "Stasiun Bandung"
  destinationLabel: string;  // Tujuan akhir, misal "Lembang"
  distanceKm: number;        // Total jarak dalam km, misal 14.2
  durationMinutes: number;   // Estimasi menit, misal 24
  routeColor: string;        // Hex warna rute menyala, default "#F59E0B"
  watermark?: string;
  audioSrc?: string;
}
```

## Palet Rekomendasi `routeColor`
- Amber Navigasi (default): `#F59E0B`
- Cyan Taktis: `#38BDF8`
- Emerald Eco: `#10B981`

## Contoh Konfigurasi (`src/data/scenes-data.ts`)
```ts
export const defaultMapRouteProps: MapRouteProps = {
  originLabel: "Monas Jakarta",
  destinationLabel: "PIK 2",
  distanceKm: 18.6,
  durationMinutes: 32,
  routeColor: "#38BDF8",
  watermark: "nafsflow.com",
};
```
