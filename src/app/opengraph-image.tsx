import { ImageResponse } from 'next/og';

export const alt = 'BloomStack — Software built to grow.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #071524 0%, #0B1F33 58%, #0E3444 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: '#112A45',
              border: '2px solid rgba(130, 216, 207, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#82D8CF',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            B
          </div>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em' }}>
            Bloom<span style={{ color: '#82D8CF' }}>Stack</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 940 }}>
          <div
            style={{
              fontSize: 20,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#82D8CF',
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            Software Development & Digital Technology
          </div>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            Software built to grow as your business does.
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 26,
              lineHeight: 1.45,
              color: '#B6C7D6',
            }}
          >
            Websites, web applications, custom software, CRM &amp; ERP systems, AI automation and digital products.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            fontSize: 20,
            color: '#82D8CF',
            fontWeight: 600,
          }}
        >
          <span>Software built to grow.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
