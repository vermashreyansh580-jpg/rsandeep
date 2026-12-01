import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 78,
          background: 'linear-gradient(135deg, #07090e 0%, #141b2c 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#d4af37',
          borderRadius: '36px',
          border: '6px solid #d4af37',
          fontWeight: 700,
          letterSpacing: '0.06em',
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
