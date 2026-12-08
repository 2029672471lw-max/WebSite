import type { Certificate } from '../data/certificates';

export interface CertificateCardProps {
  readonly certificate: Certificate;
}

/**
 * 证书卡（原站 .certificate-card）：整卡是 <a>，缩略图点击新窗口打开原图。
 * 原站缩略图 alt 为空字符串（标题已在卡片的 h3 里），此处保留。
 */
export default function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <a className="certificate-card" href={certificate.src} target="_blank" rel="noopener">
      <div className="certificate-image">
        <img
          src={certificate.src}
          width={certificate.width}
          height={certificate.height}
          loading="lazy"
          alt=""
        />
      </div>
      <h3>{certificate.title}</h3>
      <span>查看原尺寸 ↗</span>
    </a>
  );
}
