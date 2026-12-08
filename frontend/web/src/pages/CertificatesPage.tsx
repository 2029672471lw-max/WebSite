import CertificateCard from '../components/CertificateCard';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';
import { certificates } from '../data/certificates';

export default function CertificatesPage() {
  return (
    <>
      <PageSeo
        title="报告与证书 · 义信梨园"
        description="查看梨园的资质、信用和荣誉资料。"
        path="/certificates"
      />
      <PageIntro title="检测报告与证书" description="查看梨园的资质、信用和荣誉资料。" />
      <section id="certificates">
        <div className="wrap">
          <h2>资质与荣誉</h2>
          <p>这里展示梨园现有的资质、信用与荣誉证书。产品检测报告待补充。</p>
          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
