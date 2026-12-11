<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
    xmlns:html="http://www.w3.org/TR/REC-html40"
    xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">
      <head>
        <title>XML 网站地图 | 机场推荐网 (jichang-tuijian.co)</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style type="text/css">
          :root {
            --bg: #f8fafc;
            --card-bg: #ffffff;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --primary: #2563eb;
            --border: #e2e8f0;
            --tag-bg: #eff6ff;
            --tag-text: #1d4ed8;
          }
          * { box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
            color: var(--text-main);
            background: var(--bg);
            margin: 0;
            padding: 36px 20px;
            line-height: 1.5;
          }
          .container {
            max-width: 1040px;
            margin: 0 auto;
            background: var(--card-bg);
            padding: 32px 36px;
            border-radius: 14px;
            box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
            border: 1px solid var(--border);
          }
          .header {
            margin-bottom: 24px;
            border-bottom: 1px solid var(--border);
            padding-bottom: 20px;
          }
          h1 {
            font-size: 24px;
            margin: 0 0 8px;
            color: var(--text-main);
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .desc {
            font-size: 14px;
            color: var(--text-muted);
            margin: 0 0 16px;
            line-height: 1.6;
          }
          .badge-bar {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            background: var(--tag-bg);
            color: var(--tag-text);
            padding: 6px 14px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
          }
          .badge-green {
            background: #ecfdf5;
            color: #047857;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
            margin-top: 16px;
          }
          th {
            background: #f1f5f9;
            color: #334155;
            text-align: left;
            padding: 12px 14px;
            font-weight: 600;
            border-bottom: 2px solid var(--border);
          }
          td {
            padding: 12px 14px;
            border-bottom: 1px solid var(--border);
            word-break: break-all;
          }
          tr:hover td {
            background: #f8fafc;
          }
          a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 500;
          }
          a:hover {
            text-decoration: underline;
          }
          .priority-tag {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: 600;
            font-size: 12px;
            background: #f1f5f9;
            color: #475569;
          }
          .p-high {
            background: #dbeafe;
            color: #1e40af;
          }
          .p-top {
            background: #dcfce7;
            color: #15803d;
          }
          .footer {
            margin-top: 28px;
            text-align: center;
            font-size: 13px;
            color: var(--text-muted);
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌐 XML 网站地图 (Sitemap)</h1>
            <p class="desc">
              本文件为 <strong>jichang-tuijian.co</strong> 的标准 XML 网站地图，已配置 XSL 样式表以便于直观浏览。各大搜索引擎爬虫（Google、Bing、Baidu、360 等）均可直接读取此文件收录本站。
            </p>
            <div class="badge-bar">
              <span class="badge">已收录 URL 总数：<xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></span>
              <span class="badge badge-green">格式标准：Sitemap 0.9 (UTF-8)</span>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 50px;">序号</th>
                <th>页面网址 (URL)</th>
                <th style="width: 140px;">最后更新</th>
                <th style="width: 110px;">更新频次</th>
                <th style="width: 90px;">收录权重</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                  <td><xsl:value-of select="sitemap:changefreq"/></td>
                  <td>
                    <xsl:choose>
                      <xsl:when test="sitemap:priority = '1.0'">
                        <span class="priority-tag p-top">1.0 核心</span>
                      </xsl:when>
                      <xsl:when test="sitemap:priority = '0.9'">
                        <span class="priority-tag p-high">0.9 重点</span>
                      </xsl:when>
                      <xsl:when test="sitemap:priority = '0.8'">
                        <span class="priority-tag p-high">0.8 主要</span>
                      </xsl:when>
                      <xsl:otherwise>
                        <span class="priority-tag"><xsl:value-of select="sitemap:priority"/></span>
                      </xsl:otherwise>
                    </xsl:choose>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
          
          <div class="footer">
            © 2026 jichang-tuijian.co · 网站地图自动同步
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

