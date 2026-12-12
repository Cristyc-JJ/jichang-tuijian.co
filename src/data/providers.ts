import { brandDossiers, type BrandDossier } from './brandDossiers';

export type VerificationStatus = '尚未验证' | '第三方资料已核对' | '部分核验' | '已核验';
export type ArchiveStatus = 'ACTIVE' | 'ARCHIVED' | 'PENDING' | 'REMOVED';

export interface Provider {
  rank: number;
  name: string;
  englishName: string;
  slug: string;
  logoUrl: string;
  affiliateUrl: string;
  ctaEnabled: boolean;
  isFeatured: boolean;
  archiveStatus: ArchiveStatus;
  status: VerificationStatus;
  positioning: string;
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
  updatedAt: string;
  dossier?: BrandDossier;
}

const commonUnverified = ['实时结算价格与最新条款', '真实速度与晚高峰稳定性', '流媒体与 AI 服务持续可用性'];

interface SeedProvider {
  name: string;
  englishName: string;
  slug: string;
  logoUrl: string;
  affiliateUrl: string;
  ctaEnabled: boolean;
  isFeatured: boolean;
  archiveStatus: ArchiveStatus;
  status: VerificationStatus;
  positioning: string;
  summary: string;
  suitableFor: string;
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

const activeSeed: SeedProvider[] = [
  {
    name: '边缘节点 EdgeNova',
    englishName: 'EdgeNova',
    slug: 'edgenova',
    logoUrl: '/images/brands/edgenova.webp',
    affiliateUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ctaEnabled: true,
    isFeatured: true,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '全站唯一主推｜全线 IPLC 1x 倍率 · 月付/限时年付/不限时多档覆盖',
    summary: '提供 ¥15 体验月付（50GB）、¥22 标准月付（120GB）至 ¥200 极限档，另有 ¥98/年（参考站 ¥89）限时年付与 100GB/450GB 永久不限时流量包；全线标注 IPLC 1x 倍率且不限设备数，兼容 V2Ray、Trojan 与 Shadowsocks。',
    suitableFor: '需要全平台通用订阅、偏好 1x 倍率与多计费周期选择的日常及多端用户',
    startingPrice: '¥15',
    originalPrice: '¥22（标准月付）',
    billingCycle: '月起',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: '全线 IPLC 专线 · 1x 倍率 · 不限设备数',
    reportedNodes: '200+（第三方资料）',
    promoCode: 'xk808',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '极连云',
    englishName: 'JiLianYun',
    slug: 'jilianyun',
    logoUrl: '/images/brands/jilianyun.webp',
    affiliateUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '全 IPLC + 多站 BGP 中转 · 100GB–1TB 梯度大流量 · 1x 倍率',
    summary: '常规月付从 ¥18（100GB）到 ¥122（1TB）分四档配置，另设 ¥96/年（60GB/月）体验年付与 600GB 不限时大包；采用 IPLC 专线配合多站 BGP 中转，标注不限客户端数量与 1x 倍率，但明确无退款且部分长周期价格存在冲突需核对。',
    suitableFor: '需要 100GB–1TB 大流量梯度、在宽带与移动网络间切换的用户（福建/新疆用户慎选年付体验）',
    startingPrice: '¥18',
    billingCycle: '月起',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: '全 IPLC 专线 + 多站 BGP 中转 · 1x 倍率',
    reportedNodes: '150+（第三方资料）',
    promoCode: 'JLY888 / ji8888（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '光年梯',
    englishName: 'Lightyear',
    slug: 'guangnianti',
    logoUrl: '/images/brands/guangnianti.webp',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '全程 IPLC 物理专线 + 可选独享专线 · VLESS / Trojan / Hysteria2',
    summary: '月付 ¥18 起（110GB/月）至 ¥130（900GB/月），另有 ¥89/年（50GB/月）限时年付及 ¥680/月（500GB）独享公网 IP 私人专线；协议栈覆盖 VLESS、Trojan 与 Hysteria2，标注 1x 倍率与不限设备，开通后不退款。',
    suitableFor: '使用 VLESS 或 Hysteria2 现代客户端、预算敏感或需要独立公网 IP 定制专线的用户',
    startingPrice: '¥18',
    billingCycle: '月起',
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: '全程 IPLC 物理专线 + 可选独享 IEPL 专线 · 1x 倍率',
    reportedNodes: '120+（第三方资料）',
    promoCode: 'GNT80 / gnt6666（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '速界',
    englishName: 'SpeedWorld',
    slug: 'speedworld',
    logoUrl: '/images/brands/speedworld.webp',
    affiliateUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '主机/跨服游戏优化专线 · ¥15 单月试用 + 四周期完整梯度',
    summary: '提供 ¥15（50GB）单月试用与 ¥90/年（70GB/月）限时年付，常规极速版至跃迁版月付 ¥25–¥200 覆盖 130GB–1000GB（参考站录 150GB–1200GB）；兼容 PC、移动端及 PlayStation/Xbox 主机加速场景，超速版年付存在倒挂需注意。',
    suitableFor: '有主机（PS/Xbox）或跨区游戏连接需求、希望先用 ¥15 单月试用验证延迟的用户',
    startingPrice: '¥15',
    originalPrice: '¥25（常规极速版）',
    billingCycle: '月起',
    protocols: ['V2Ray', 'VLESS', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'PlayStation', 'Xbox'],
    network: 'IPLC / IEPL 专线（游戏与多端低丢包优化）',
    reportedNodes: '160+（第三方资料）',
    promoCode: 'sujie888 / sss1111（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '快狸',
    englishName: 'KuaiLi',
    slug: 'kuaili',
    logoUrl: '/images/brands/kuaili.webp',
    affiliateUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '新手低门槛月付 · ¥15 月狸小包起 · 50GB–1000GB 多档',
    summary: '入门月狸小套餐 ¥15/月（50GB）与森狸年付 ¥120/年（30GB/月），常规小狸至天狸月付 ¥22–¥180 覆盖 100GB–1000GB；线路在档案记录为 IEPL、参考站记录为 BGP 中转+专线备份，iOS 客户端支持需购买前在面板单独确认。',
    suitableFor: '使用 Windows、macOS 或 Android 设备、希望以 ¥15 低门槛试错的入门用户',
    startingPrice: '¥15',
    billingCycle: '月起',
    protocols: ['V2Ray', 'Shadowsocks'],
    platforms: ['Windows', 'macOS', 'Android'],
    network: 'IEPL 专线 / BGP 三网优化中转+专线备份（双口径待核实）',
    reportedNodes: '140+（第三方资料）',
    promoCode: 'kl888（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '可信云',
    englishName: 'Kosing Cloud',
    slug: 'kexinyun',
    logoUrl: '/images/brands/kexinyun.webp',
    affiliateUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '隐私导向 IEPL 专线 · VLESS / Trojan · ¥15 月付小包起',
    summary: '提供 ¥15/月（60GB）月付小包与 ¥96/年（60GB/月）年费小礼包，常规基础至旗舰版 ¥25–¥200/月覆盖 150GB–1200GB 且季/半年/年付阶梯折扣一致；采用 IEPL 专线与 VLESS/Trojan 协议，主打无日志与匿名支付，但缺少独立审计。',
    suitableFor: '重视 VLESS/Trojan 协议加密传输与阶梯周期定价、愿意自行核验隐私条款的用户',
    startingPrice: '¥15',
    billingCycle: '月起',
    protocols: ['VLESS', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'IEPL 专线 · 60+ 至 110+ 节点（第三方资料）',
    reportedNodes: '60+（档案）/ 110+（参考站）',
    promoCode: 'kxy80 / kkk333（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '云界线',
    englishName: 'YunJieXian',
    slug: 'yunjiexian',
    logoUrl: '/images/brands/yunjiexian.webp',
    affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '第三方资料已核对',
    positioning: '轻量日常与第二备用专线 · IEPL 基础方案 · 7 折码 yjx888',
    summary: '参考资料记录月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起；采用 IEPL 基础专线与 Shadowsocks/Trojan 协议，覆盖美、日、新等主流地区，具体月流量配额与长周期档位需登录注册页后在商店确认。',
    suitableFor: '寻找 ¥15 左右折后价轻量日常连接或双机场冗余备用线路的用户',
    startingPrice: '¥15.40',
    originalPrice: '¥22',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'IEPL 基础专线（120+ 节点第三方资料）',
    reportedNodes: '120+（第三方资料）',
    promoCode: 'yjx888',
    sourceName: 'fanqiangjichang.cc / jichangssr.vip + 注册页实测验证',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '大佬云',
    englishName: 'DaLaoYun',
    slug: 'dalaoyun',
    logoUrl: '/images/brands/dalaoyun.webp',
    affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '部分核验',
    positioning: '多终端家庭共享 · 财云 IEPL / 凌云御云 IPLC 分档 + 不限时包',
    summary: '正式档案收录 ¥96/年活动包（60GB/月）、¥19.99–¥73/月四档（100GB–600GB）及 ¥268/200GB、¥498/500GB 一次性随心包，参考站另录 ¥23 原价（7 折 ¥16.10）；融合多地 BGP 与 IEPL/IPLC 专线，支持多终端同时在线共享。',
    suitableFor: '需要多设备家庭共享、分档专线选择或一次性不限时流量包的用户',
    startingPrice: '¥19.99',
    originalPrice: '¥23（参考站原价）',
    billingCycle: '月起',
    protocols: ['VLESS', 'Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Router'],
    network: '多地 BGP + 财云/初云 IEPL + 凌云/御云 IPLC（1x 倍率）',
    reportedNodes: '180+（第三方资料）',
    promoCode: 'dly88 / dly888（待核实）',
    sourceName: '用户品牌档案 V3.0 + fanqiangjichang.cc / jichangssr.vip 交叉核对',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '环球梯',
    englishName: 'HuanQiuTi',
    slug: 'huanqiuti',
    logoUrl: '/images/brands/huanqiuti.webp',
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '第三方资料已核对',
    positioning: 'BGP 中转 + IEPL 专线 · 热门地区轻量入门 · 7 折码 HQ66',
    summary: '参考资料显示月付原价 ¥22 起，配合 7 折码 HQ66 折后约 ¥15.40/月起；采用 BGP 三网中转搭配 IEPL 专线，聚焦美、日、新等常见热门地区，冷门小众国家覆盖较少，适合配置门槛低、专注基础网页与轻办公的用户。',
    suitableFor: '仅需常见热门地区节点、希望快速完成客户端配置与轻办公使用的用户',
    startingPrice: '¥15.40',
    originalPrice: '¥22',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'BGP 三网中转 + IEPL 专线（100+ 节点第三方资料）',
    reportedNodes: '100+（第三方资料）',
    promoCode: 'HQ66',
    sourceName: 'fanqiangjichang.cc / jichangssr.vip',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    slug: 'shandianshu',
    logoUrl: '/images/brands/shandianshu.webp',
    affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '第三方资料已核对',
    positioning: 'IEPL 双入口冗余专线 · 抗单点故障 · 7 折码 sd88',
    summary: '参考资料记录月付原价 ¥22 起，使用 7 折码 sd88 后约 ¥15.40/月起；核心特色为 IEPL 双入口冗余架构，在单入口检修或波动时可切换另一入口，支持 Shadowsocks 与 Trojan 协议及全平台通用客户端。',
    suitableFor: '看重双入口冗余切换、需要相对连续连接体验的日常办公与流媒体用户',
    startingPrice: '¥15.40',
    originalPrice: '¥22',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'IEPL 双入口冗余专线（110+ 节点第三方资料）',
    reportedNodes: '110+（第三方资料）',
    promoCode: 'sd88',
    sourceName: 'fanqiangjichang.cc / jichangssr.vip',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '榴莲云',
    englishName: 'LiuLianYun',
    slug: 'liulianyun',
    logoUrl: '/images/brands/liulianyun.webp',
    affiliateUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '第三方资料已核对',
    positioning: 'IPLC / IEPL 组合专线 · 地区分布均衡 · 7 折码 ll88',
    summary: '参考资料标注月付原价 ¥24 起，配合 7 折码 ll88 折后约 ¥16.80/月起；采用 IPLC 与 IEPL 组合专线，美、日、新等主流地区分布相对均衡，支持 Shadowsocks/Trojan 协议（原始注册入口保留 HTTP 协议并自动跳转 HTTPS）。',
    suitableFor: '需要多个主流地区均衡切换、偏好组合专线架构的常规流媒体与网页用户',
    startingPrice: '¥16.80',
    originalPrice: '¥24',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'IPLC / IEPL 组合专线（120+ 节点第三方资料）',
    reportedNodes: '120+（第三方资料）',
    promoCode: 'll88',
    sourceName: 'fanqiangjichang.cc / jichangssr.vip',
    sourceCheckedAt: '2026-12-11',
  },
  {
    name: '神行加速',
    englishName: 'ShenXing',
    slug: 'shenxingjiasu',
    logoUrl: '/images/brands/shenxingjiasu.webp',
    affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    ctaEnabled: true,
    isFeatured: false,
    archiveStatus: 'ACTIVE',
    status: '第三方资料已核对',
    positioning: 'IEPL 智能选路 · 蜂窝/Wi-Fi 切换优化 · 7 折码 sx0077',
    summary: '参考资料记录月付原价 ¥23 起，配合 7 折码 sx0077 折后约 ¥16.10/月起；围绕手机 4G/5G 蜂窝与 Wi-Fi 频繁切换场景做 IEPL 智能选路衔接优化，兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN 等主流客户端。',
    suitableFor: '以手机、平板为主力终端，经常在通勤蜂窝网络与 Wi-Fi 间切换的移动办公用户',
    startingPrice: '¥16.10',
    originalPrice: '¥23',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'Trojan'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: 'IEPL 智能选路专线（100+ 节点第三方资料）',
    reportedNodes: '100+（第三方资料）',
    promoCode: 'sx0077',
    sourceName: 'fanqiangjichang.cc / jichangssr.vip',
    sourceCheckedAt: '2026-12-11',
  },
];

const archivedSeed: SeedProvider[] = [
  {
    name: '瞬云',
    englishName: 'ShunYun',
    slug: 'shunyun',
    logoUrl: '/images/brands/shunyun.png',
    affiliateUrl: '',
    ctaEnabled: false,
    isFeatured: false,
    archiveStatus: 'ARCHIVED',
    status: '第三方资料已核对',
    positioning: '历史品牌档案（ARCHIVED）｜不再主推，保留历史记录',
    summary: '旧站历史收录品牌。历史第三方截图曾记录 ¥20.0/月起、Shadowsocks/WireGuard 协议与按量计费描述；当前已转入历史档案，停止旧注册入口主动推广。',
    suitableFor: '历史资料检索与旧站用户核对档案',
    startingPrice: '¥20.0（历史快照）',
    billingCycle: '月起',
    protocols: ['Shadowsocks', 'WireGuard'],
    platforms: ['Windows', 'Android', 'Linux'],
    network: '按量计费、连接时间较短（历史第三方页面描述）',
    reportedNodes: '80+（历史记录）',
    sourceName: '旧站历史档案（2026-11-03 快照）',
    sourceCheckedAt: '2026-11-03',
  },
  {
    name: '云图',
    englishName: 'YunTu',
    slug: 'yuntu',
    logoUrl: '/images/brands/yuntu.png',
    affiliateUrl: '',
    ctaEnabled: false,
    isFeatured: false,
    archiveStatus: 'ARCHIVED',
    status: '第三方资料已核对',
    positioning: '历史品牌档案（ARCHIVED）｜不再主推，保留历史记录',
    summary: '旧站历史收录品牌。历史第三方截图曾记录 ¥25.0/月起与全节点 1x 倍率专线描述；当前已转入历史档案，停止旧注册入口主动推广。',
    suitableFor: '历史资料检索与旧站用户核对档案',
    startingPrice: '¥25.0（历史快照）',
    billingCycle: '月起',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    network: '全节点 1 倍率、全线专线（历史第三方页面描述）',
    reportedNodes: '160+（历史记录）',
    sourceName: '旧站历史档案（2026-11-03 快照）',
    sourceCheckedAt: '2026-11-03',
  },
  {
    name: '鲲鹏加速',
    englishName: 'KunPeng',
    slug: 'kunpengjiasu',
    logoUrl: '/images/brands/kunpengjiasu.svg',
    affiliateUrl: '',
    ctaEnabled: false,
    isFeatured: false,
    archiveStatus: 'ARCHIVED',
    status: '尚未验证',
    positioning: '历史品牌档案（ARCHIVED）｜资料不足，保留历史记录',
    summary: '旧站历史收录品牌。除历史名称与旧入口外，缺少可核实的套餐、协议与节点数据；当前已转入历史档案，停止旧注册入口主动推广。',
    suitableFor: '历史资料检索与购买前尽调参考',
    sourceName: '旧站历史档案（2026-11-03 快照）',
    sourceCheckedAt: '2026-11-03',
  },
];

function buildProvider(item: SeedProvider, index: number): Provider {
  const dossier = brandDossiers[item.slug];
  return {
    rank: index + 1,
    ...item,
    officialData: item.ctaEnabled
      ? ['品牌名称与本地化 Logo', '用户指定并核验的注册入口', '套餐与线路参考档案']
      : ['历史品牌名称', '历史快照记录（已停用推广入口）'],
    unverified: [...commonUnverified],
    updatedAt: item.archiveStatus === 'ACTIVE' ? '2026-12-11' : '2026-11-03',
    ...(dossier ? { dossier } : {}),
  };
}

/** 12 家当前收录的活跃机场品牌（按用户指定目录顺序排列，不代表性能排名）。 */
export const providers: Provider[] = activeSeed.map((item, idx) => buildProvider(item, idx));

/** 3 家旧站历史归档品牌（保留历史档案页面与内链，不参与主推与主动推广）。 */
export const archivedProviders: Provider[] = archivedSeed.map((item, idx) => buildProvider(item, activeSeed.length + idx));

/** 全站全部品牌（12 活跃 + 3 归档），供静态路由 /reviews/[slug]/ 与 /jichang/[slug]/ 生成。 */
export const allProviders: Provider[] = [...providers, ...archivedProviders];

export const featuredProvider: Provider = providers[0];

export const updatedAt = '2026-12-11';
