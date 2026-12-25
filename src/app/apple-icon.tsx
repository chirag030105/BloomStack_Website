import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B1F33',
          borderRadius: 36,
          color: '#FFFFFF',
          fontSize: 82,
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        <span style={{ color: '#82D8CF' }}>B</span>
      </div>
    ),
    { ...size }
  );
}
