export type VerificationStatus = '尚未验证' | '第三方资料已核对' | '部分核验' | '已核验';

export interface Provider {
  rank: number;
  name: string;
  slug: string;
  logoUrl: string;
  affiliateUrl: string;
  status: VerificationStatus;
  summary: string;
  suitableFor: string;
  officialData: string[];
  unverified: string[];
  startingPrice?: string;
  originalPrice?: string;
  billingCycle?: string;
  protocols?: string[];
  platforms?: string[];
  network?: string;
  reportedNodes?: string;
  reportedAvailability?: string;
  promoCode?: string;
  sourceName?: string;
  sourceCheckedAt?: string;
}

const commonUnverified = ['价格与套餐', '节点数量与地区', '速度与晚高峰稳定性', '退款政策', '流媒体与 AI 服务可用性'];

const providerEntries: Array<[string, string, string]> = [
  ['边缘节点 EdgeNova', 'edgenova', 'https://vip.edgenovaaff.com/#/?code=2OqZX1IP'],
  ['速界', 'speedworld', 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY'],
  ['快狸', 'kuaili', 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU'],
  ['可信云', 'kexinyun', 'https://shadow_vps.kosingaff.com/#/register?code=UvY3PsfK'],
  ['瞬云', 'shunyun', 'https://ddd.jichang.best/#/register?code=M4UujXjz'],
  ['光年梯', 'guangnianti', 'https://gnt001.gntvipaff.cc/#/?code=yAzo4IqK'],
  ['极连云', 'jilianyun', 'https://a1917.jlyvipaff.com/#/?code=vT32Xl9X'],
  ['云图', 'yuntu', 'https://super.ytjcok.org/#/register?code=75w0GoY2'],
  ['鲲鹏加速', 'kunpengjiasu', 'https://kunpengjiasu.com/#/register?code=ZXXratoj'],
  ['云界线', 'yunjiexian', 'https://youxia01.yunjiexianaff.com/#/?code=Wj8f6Nh4'],
  ['大佬云', 'dalaoyun', 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf'],
  ['环球梯', 'huanqiuti', 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF'],
  ['闪电鼠', 'shandianshu', 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9'],
  ['榴莲云', 'liulianyun', 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v'],
  ['神行加速', 'shenxingjiasu', 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO']
];

const providerLogos: Record<string, string> = {
  edgenova: 'https://jichangjiance.net/edgenova_logo.png',
  speedworld: 'https://jichangjiance.net/sujie_logo.png',
  kuaili: 'https://jichangjiance.net/kuaili_logo.png',
  kexinyun: 'https://jichangjiance.net/kexinyun_logo.png',
  shunyun: 'https://jichangjiance.net/shunyun_logo.png',
  guangnianti: 'https://jichangjiance.net/guangnianti_logo.png',
  jilianyun: 'https://jichangjiance.net/jilianyun_logo.png',
  yuntu: 'https://jichangjiance.net/yuntu_logo.png',
  kunpengjiasu: 'https://jichangcloud.co/images/providers/kunpeng.svg',
  yunjiexian: 'https://jichangjiance.net/yunjiexian_logo.png',
  dalaoyun: 'https://jichangjiance.net/dalaoyun_logo.png',
  huanqiuti: 'https://jichangjiance.net/huanqiuti_logo.png',
  shandianshu: 'https://jichangjiance.net/shandianshu_logo.png',
  liulianyun: 'https://jichangjiance.net/liulianyun_logo.png',
  shenxingjiasu: 'https://jichangjiance.net/shenxing_logo.png',
};

const priorityOrder = ['edgenova', 'guangnianti', 'jilianyun'];

const reportedDetails: Record<string, Partial<Provider>> = {
  edgenova: { startingPrice: '¥15.0', billingCycle: '月起', protocols: ['V2Ray', 'Trojan', 'Shadowsocks'], platforms: ['Windows', 'macOS', 'iOS', 'Android'], network: '全线 IPLC 专线（第三方页面描述）', reportedNodes: '200+', reportedAvailability: '99.9%' },
  jilianyun: { startingPrice: '¥15.5', billingCycle: '月起', protocols: ['V2Ray', 'Trojan', 'Shadowsocks'], platforms: ['Windows', 'macOS', 'iOS', 'Android'], network: '多站 BGP 中转（第三方页面描述）', reportedNodes: '150+', reportedAvailability: '99.8%' },
  guangnianti: { startingPrice: '¥13.0', billingCycle: '月起', protocols: ['VLESS', 'Trojan', 'Hysteria2'], platforms: ['Windows', 'macOS', 'iOS', 'Android'], network: 'AES-256 加密、无日志（第三方页面声称）', reportedNodes: '120+', reportedAvailability: '99.6%' },
  yuntu: { startingPrice: '¥25.0', billingCycle: '月起', protocols: ['V2Ray', 'Trojan', 'Shadowsocks'], platforms: ['Windows', 'macOS', 'iOS', 'Android'], network: '全节点 1 倍率、全线专线（第三方页面描述）', reportedNodes: '160+', reportedAvailability: '99.7%' },
  kuaili: { startingPrice: '¥15.0', billingCycle: '月起', protocols: ['V2Ray', 'Shadowsocks'], platforms: ['Windows', 'macOS', 'Android'], network: '一键订阅与快速连接（第三方页面描述）', reportedNodes: '140+', reportedAvailability: '99.6%' },
  speedworld: { startingPrice: '¥15.0', billingCycle: '月起', protocols: ['V2Ray', 'Trojan'], platforms: ['Windows', 'macOS', 'PlayStation', 'Xbox'], network: '游戏优化与专线节点（第三方页面描述）', reportedNodes: '160+', reportedAvailability: '99.8%' },
  kexinyun: { startingPrice: '¥15.0', billingCycle: '月起', protocols: ['VLESS', 'Trojan'], platforms: ['Windows', 'macOS', 'iOS', 'Android'], network: '数据加密、无日志（第三方页面声称）', reportedNodes: '110+', reportedAvailability: '99.5%' },
  yunjiexian: { startingPrice: '¥15.40', originalPrice: '¥22', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['待进一步核验'], network: 'IEPL 基础方案、晚高峰约 420Mbps（第三方页面声称）', promoCode: 'yjx888' },
  dalaoyun: { startingPrice: '¥16.10', originalPrice: '¥23', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['待进一步核验'], network: '多线 IEPL、晚高峰约 500Mbps（第三方页面声称）', promoCode: 'dly88' },
  huanqiuti: { startingPrice: '¥15.40', originalPrice: '¥22', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['待进一步核验'], network: 'BGP 接入搭配 IEPL、晚高峰约 440Mbps（第三方页面声称）', promoCode: 'HQ66' },
  shandianshu: { startingPrice: '¥15.40', originalPrice: '¥22', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['待进一步核验'], network: 'IEPL 双入口、晚高峰约 520Mbps（第三方页面声称）', promoCode: 'sd88' },
  liulianyun: { startingPrice: '¥16.80', originalPrice: '¥24', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['待进一步核验'], network: 'IPLC / IEPL 组合、晚高峰约 480Mbps（第三方页面声称）', promoCode: 'll88' },
  shenxingjiasu: { startingPrice: '¥16.10', originalPrice: '¥23', billingCycle: '月起', protocols: ['待进一步核验'], platforms: ['移动端友好'], network: 'IEPL 智能选路、晚高峰约 460Mbps（第三方页面声称）', promoCode: 'sx0077' },
  shunyun: { startingPrice: '¥20.0', billingCycle: '月起', protocols: ['Shadowsocks', 'WireGuard'], platforms: ['Windows', 'Android', 'Linux'], network: '按量计费、连接时间较短（第三方页面描述）', reportedNodes: '80+', reportedAvailability: '99.2%' },
};
const orderedProviderEntries = [...providerEntries].sort((a, b) => {
  const aPriority = priorityOrder.indexOf(a[1]);
  const bPriority = priorityOrder.indexOf(b[1]);
  if (aPriority === -1 && bPriority === -1) return 0;
  if (aPriority === -1) return 1;
  if (bPriority === -1) return -1;
  return aPriority - bPriority;
});

export const providers: Provider[] = orderedProviderEntries.map(([name, slug, affiliateUrl], index) => {
  const reported = reportedDetails[slug];
  return {
    rank: index + 1,
    name,
    slug,
    logoUrl: providerLogos[slug],
    affiliateUrl,
    status: reported ? '第三方资料已核对' : '尚未验证',
    summary: reported ? '已核对第三方榜单截图中的公开资料；价格、线路与可用性仍应以商家当前页面为准。' : '已收录服务入口。详细套餐、线路和实测数据尚待核验。',
    suitableFor: reported ? '希望比较公开价格、协议与平台支持，并先短期试用的用户' : '希望自行查看当前公开套餐，并先短期试用的用户',
    officialData: ['服务名称', '用户提供的注册入口'],
    unverified: reported ? ['商家当前套餐', '真实速度与晚高峰稳定性', '退款政策', '流媒体与 AI 服务可用性'] : [...commonUnverified],
    ...reported,
    ...(reported ? { sourceName: 'jichang365.com 榜单截图', sourceCheckedAt: '2026-11-03' } : {}),
  };
});

export const updatedAt = '2026-11-02';
