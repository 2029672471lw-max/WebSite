/** 一张证书卡片（原站 certificates.html 的 .certificate-card，共 9 张）。 */
export interface Certificate {
  readonly id: string;
  readonly title: string;
  /** 缩略图与大图同源，均指向 public/images/certificates/。 */
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

/** 顺序与原站完全一致。 */
export const certificates: readonly Certificate[] = [
  {
    id: 'agri-qualification',
    title: '中国农业行业资质等级证书',
    src: '/images/certificates/agri-qualification.png',
    width: 285,
    height: 198,
  },
  {
    id: 'consumer-credit',
    title: '责任信用评价证书',
    src: '/images/certificates/consumer-credit.png',
    width: 295,
    height: 197,
  },
  {
    id: 'enterprise-credit',
    title: '企业信用等级证书',
    src: '/images/certificates/enterprise-credit.png',
    width: 297,
    height: 198,
  },
  {
    id: 'rural-honor',
    title: '山东省乡村产业振兴带头人荣誉证书',
    src: '/images/certificates/rural-honor.png',
    width: 297,
    height: 200,
  },
  {
    id: 'enterprise-credit-photo',
    title: '企业信用等级证书实拍',
    src: '/images/certificates/enterprise-credit-photo.png',
    width: 297,
    height: 198,
  },
  {
    id: 'integrity-business',
    title: '诚信经营示范单位',
    src: '/images/certificates/integrity-business.png',
    width: 148,
    height: 199,
  },
  {
    id: 'contract-credit',
    title: '重质量守信用企业',
    src: '/images/certificates/contract-credit.png',
    width: 148,
    height: 199,
  },
  {
    id: 'agri-qualification-plaque',
    title: '中国农业行业资质等级证书牌匾',
    src: '/images/certificates/agri-qualification-plaque.png',
    width: 297,
    height: 198,
  },
  {
    id: 'consumer-satisfaction-plaque',
    title: '全国消费者放心满意单位牌匾',
    src: '/images/certificates/consumer-satisfaction-plaque.png',
    width: 297,
    height: 198,
  },
];
