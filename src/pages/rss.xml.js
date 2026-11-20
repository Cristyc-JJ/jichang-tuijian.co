import rss from '@astrojs/rss';
import { guides } from '../data/guides';
import { guideEnhancements } from '../data/guideEnhancements';
import { seoTopics } from '../data/seoTopics';

export async function GET(context) {
  return rss({
    title: '机场推荐',
    description: '机场推荐、套餐对比、客户端教程与场景选择指南。',
    site: context.site,
    customData: '<language>zh-CN</language>',
    items: [
      ...seoTopics.map(topic => ({ title:topic.title, description:topic.description, link:`/topics/${topic.slug}/`, pubDate:new Date('2026-11-16T00:00:00+08:00') })),
      ...Object.entries(guides).map(([slug,guide]) => ({ title:guideEnhancements[slug]?.seoTitle ?? guide.title, description:guide.description, link:`/guides/${slug}/`, pubDate:new Date('2026-11-16T00:00:00+08:00') })),
    ]
  });
}
