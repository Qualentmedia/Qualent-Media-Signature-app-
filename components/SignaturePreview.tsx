import React, { useRef } from 'react';
import { SignatureData } from '../types';

interface SignaturePreviewProps {
  data: SignatureData;
}

const SignaturePreview: React.FC<SignaturePreviewProps> = ({ data }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  // Social Icon Helper - Uses public CDN images for better email client compatibility (Outlook, Gmail, etc.)
  const SocialIcon = ({ type, url }: { type: 'linkedin' | 'twitter' | 'youtube' | 'instagram', url: string }) => {
    if (!url) return null;
    
    let iconUrl = '';
    // Using standard high-quality icons
    switch(type) {
        case 'linkedin':
            iconUrl = 'https://cdn-icons-png.flaticon.com/512/174/174857.png';
            break;
        case 'twitter':
            iconUrl = 'https://cdn-icons-png.flaticon.com/512/5969/5969020.png'; // X Corp
            break;
        case 'youtube':
            iconUrl = 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png';
            break;
        case 'instagram':
            iconUrl = 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png';
            break;
    }

    return (
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'inline-block', marginRight: '8px' }}>
        <img 
            src={iconUrl} 
            alt={type} 
            width="24" 
            height="24" 
            style={{ 
                width: '24px', 
                height: '24px', 
                display: 'block', 
                borderRadius: '4px',
                border: '0'
            }} 
        />
      </a>
    );
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 overflow-auto">
      {/* 
        This wrapper div is what gets copied. 
        Inline styles are critical for email signatures.
      */}
      <div 
        id="signature-content" 
        ref={previewRef}
        style={{ fontFamily: 'Arial, sans-serif', fontSize: '14px', lineHeight: '1.4', color: '#333333' }}
      >
        <div style={{ marginBottom: '20px', color: '#333333', fontSize: '16px' }}>
          Best Regards,
        </div>

        <table cellPadding="0" cellSpacing="0" style={{ border: 'none', width: '100%', maxWidth: '600px' }}>
          <tbody>
            <tr>
              {/* Logo Column */}
              <td style={{ paddingRight: '20px', verticalAlign: 'top', width: '100px' }}>
                {data.logoUrl && (
                  <img 
                    src={data.logoUrl} 
                    alt="Logo" 
                    width="80"
                    height="80"
                    style={{ width: '80px', height: 'auto', borderRadius: '50%', display: 'block', border: '0', objectFit: 'cover' }} 
                  />
                )}
              </td>

              {/* Info Column */}
              <td style={{ verticalAlign: 'top' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a56db', marginBottom: '4px' }}>
                  {data.name}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#000000', marginBottom: '15px', textTransform: 'uppercase' }}>
                  {data.title}
                  {data.company ? ` | ${data.company}` : ''}
                </div>
                
                <div style={{ borderTop: '1px solid #cccccc', margin: '10px 0', width: '100%' }}></div>

                <table cellPadding="0" cellSpacing="0" style={{ border: 'none', width: '100%' }}>
                   <tbody>
                     {data.website && (
                       <tr>
                         <td style={{ width: '80px', fontWeight: 'bold', fontSize: '12px', paddingBottom: '4px', color: '#333333' }}>WEBSITE:</td>
                         <td style={{ paddingBottom: '4px' }}>
                           <a href={`https://${data.website.replace(/^https?:\/\//, '')}`} style={{ color: '#333333', textDecoration: 'none' }}>{data.website}</a>
                         </td>
                       </tr>
                     )}
                     {data.email && (
                       <tr>
                         <td style={{ width: '80px', fontWeight: 'bold', fontSize: '12px', paddingBottom: '4px', color: '#333333' }}>EMAIL:</td>
                         <td style={{ paddingBottom: '4px' }}>
                           <a href={`mailto:${data.email}`} style={{ color: '#333333', textDecoration: 'none' }}>{data.email}</a>
                         </td>
                       </tr>
                     )}
                     {data.address && (
                       <tr>
                         <td style={{ width: '80px', fontWeight: 'bold', fontSize: '12px', paddingBottom: '4px', verticalAlign: 'top', color: '#333333' }}>ADDRESS:</td>
                         <td style={{ paddingBottom: '4px' }}>{data.address}</td>
                       </tr>
                     )}
                      {data.phone && (
                       <tr>
                         <td style={{ width: '80px', fontWeight: 'bold', fontSize: '12px', paddingBottom: '4px', verticalAlign: 'top', color: '#333333' }}>PHONE:</td>
                         <td style={{ paddingBottom: '4px' }}>{data.phone}</td>
                       </tr>
                     )}
                   </tbody>
                </table>

                <div style={{ marginTop: '15px' }}>
                  <SocialIcon type="linkedin" url={data.socials.linkedin} />
                  <SocialIcon type="twitter" url={data.socials.twitter} />
                  <SocialIcon type="youtube" url={data.socials.youtube} />
                  <SocialIcon type="instagram" url={data.socials.instagram} />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Banner */}
        {data.bannerUrl && (
           <div style={{ marginTop: '20px', width: '100%', maxWidth: '600px' }}>
             <img 
               src={data.bannerUrl} 
               alt="Banner" 
               style={{ width: '100%', height: 'auto', display: 'block', border: '0' }} 
             />
           </div>
        )}

        {/* Disclaimer */}
        {data.disclaimer && (
          <div style={{ marginTop: '15px', fontSize: '10px', color: '#888888', textAlign: 'justify', maxWidth: '600px', lineHeight: '1.3' }}>
            {data.disclaimer}
          </div>
        )}
      </div>
    </div>
  );
};

export default SignaturePreview;