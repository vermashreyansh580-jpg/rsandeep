import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: '#07090e',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#d4af37',
          borderRadius: '50%',
          border: '2px solid #d4af37',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}
      >
        RS
      </div>
    ),
    {
      ...size,
    }
  );
}
