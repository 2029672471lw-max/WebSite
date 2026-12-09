import CertificateCard from '../components/CertificateCard';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';
import { brochureCertificates, certificates } from '../data/certificates';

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
          <p>这里逐张展示梨园的资质、信用与荣誉资料，点开可查看原尺寸。</p>
          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap">
        <h2>企业认证档案</h2>
        <p>以下证书摘自 2023 年企业宣传册，供查阅历史认证信息。现行认证有效期以最新证书为准。</p>
        <div className="certificate-grid">
          {brochureCertificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      </section>
      <section className="feature-band">
        <div className="wrap">
          <h2>产品批次检测报告</h2>
          <p>本栏暂未收录产品批次检测报告。企业认证档案记录认证事项，批次检测报告则应列明送检样品、检测日期和检测结果。</p>
        </div>
      </section>
    </>
  );
}
