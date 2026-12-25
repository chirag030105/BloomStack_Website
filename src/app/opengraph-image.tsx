import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const alt = 'BloomStack — Turning ideas into impact';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const logo = readFileSync(join(process.cwd(), 'public/branding/bloomstack-final-logo.png')).toString('base64');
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} alt="BloomStack" width={360} height={120} />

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

      </div>
    ),
    { ...size }
  );
}
