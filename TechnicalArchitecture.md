## 1. Architecture Design
```mermaid
flowchart TB
    subgraph Frontend
        A[React Components] --> B[D3.js Charts]
        A --> C[CSS Animations]
        A --> D[Canvas Effects]
        A --> E[SVG Animations]
    end
    subgraph Data Layer
        F[CSV Files] --> G[Data Parser]
        G --> H[Data Store]
    end
    Frontend --> Data Layer
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **Initialization Tool**: vite-init
- **Backend**: None (纯前端项目，数据通过CSV文件加载)
- **数据可视化**: D3.js@7
- **动画库**: GSAP (用于复杂动画)
- **图标**: Lucide React

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页入口，滚动浏览所有章节 |

## 4. Project Structure
```
src/
├── components/
│   ├── HeroPage/           # 首页组件
│   │   ├── WaterBackground.tsx   # Canvas动态水面背景
│   │   ├── DragonBoat.tsx        # SVG数字龙舟动画
│   │   ├── ChinaMap.tsx          # 中国地图轮廓
│   │   ├── WorldMap.tsx          # 全球地图节点
│   │   └── HeroText.tsx          # 文案展示
│   ├── DataSourcePage/     # 数据来源页面组件
│   │   ├── DataCard.tsx          # 数据源卡片
│   │   ├── DataRiver.tsx         # 数据河流动画
│   │   ├── NumberAnimation.tsx   # 数字增长动画
│   │   └── ProcessFlow.tsx       # 数据处理流程
│   ├── GlobalMapPage/      # 全球传播地图页面组件
│   │   ├── Globe3D.tsx           # 3D旋转地球
│   │   ├──传播Nodes.tsx          # 传播节点
│   │   ├── GoldenRoute.tsx       # 金色航线
│   │   └── InfoBox.tsx           # 交互信息框
│   ├── ContentAnalysisPage/ # 内容类型分析页面组件
│   │   ├── DragonBoatChart.tsx   # 数据龙舟图
│   │   └── ContentText.tsx       # 分析文字
│   ├── AlgorithmPage/      # 算法筛选页面组件
│   │   ├── AlgorithmFilter.tsx   # 算法筛选器
│   │   └── QuadrantChart.tsx     # 四象限图
│   └── CultureLadderPage/  # 文化认知阶梯页面组件
│       ├── CulturalFunnel.tsx    # 文化认知漏斗
│       ├── KeywordCloud.tsx      # 关键词云
│       └── CultureGap.tsx        # 文化断层分析
├── data/
│   ├── parser.ts          # CSV数据解析器
│   ├── youtubeData.ts     # YouTube数据模型
│   ├── tiktokData.ts      # TikTok数据模型
│   ├── facebookData.ts    # Facebook数据模型
│   └── countryData.ts     # 国家数据模型
├── hooks/
│   ├── useScrollAnimation.ts    # 滚动动画Hook
│   └── useDataStore.ts          # 数据存储Hook
├── utils/
│   ├── textAnalyzer.ts    # 文本分析工具
│   ├── chartUtils.ts      # 图表工具函数
│   └── formatters.ts      # 数据格式化工具
├── App.tsx                # 主应用组件
├── main.tsx               # 入口文件
└── index.css              # 全局样式
```

## 5. Data Model

### 5.1 YouTube Video Data
| Field | Type | Description |
|-------|------|-------------|
| title | string | 视频标题 |
| channelName | string | 频道名称 |
| viewCount | number | 播放量 |
| likes | number | 点赞量 |
| date | string | 发布时间 |
| duration | string | 视频时长 |
| type | string | 视频类型 |
| url | string | 视频链接 |
| commentsCount | number | 评论量 |

### 5.2 TikTok Video Data
| Field | Type | Description |
|-------|------|-------------|
| text | string | 视频文案 |
| diggCount | number | 点赞量 |
| replyCommentTotal | number | 评论量 |
| createTimeISO | string | 发布时间 |
| uniqueId | string | 用户ID |
| videoWebUrl | string | 视频链接 |

### 5.3 Facebook Post Data
| Field | Type | Description |
|-------|------|-------------|
| post_id | string | 帖子ID |
| url | string | 帖子链接 |
| message | string | 帖子内容 |
| timestamp | number | 发布时间戳 |
| comments_count | number | 评论数 |
| reactions_count | number | 反应数 |
| author/name | string | 作者名称 |

### 5.4 Country Data
| Field | Type | Description |
|-------|------|-------------|
| country | string | 国家名称 |
| code | string | 国家代码 |
| lat | number | 纬度 |
| lng | number | 经度 |
| videos | number | 视频数量 |
| interactions | number | 互动量 |
| keywords | string[] | 高频关键词 |

### 5.5 Topic Data
| Field | Type | Description |
|-------|------|-------------|
| topic | string | 主题名称 |
| category | string | 主题分类（节庆/竞技/源流/文化） |
| count | number | 数量 |
| percentage | number | 占比(%) |

### 5.6 Keyword Data
| Field | Type | Description |
|-------|------|-------------|
| keyword | string | 关键词 |
| frequency | number | 出现频率 |
| culturalDistance | number | 文化距离(1-8) |

### 5.7 CulturalFunnel Data
| Field | Type | Description |
|-------|------|-------------|
| keyword | string | 关键词 |
| label | string | 认知层级名称 |
| percentage | number | 认知百分比 |

## 6. DDL Statements (Local Data)
本项目为纯前端项目，数据通过CSV文件加载，无需数据库DDL。数据在运行时解析并存储在内存中。

## 7. Key Technical Points

### 7.1 动态水面背景
- 使用Canvas绘制动态水波效果
- 通过正弦函数模拟水面波动
- 渐变透明度模拟水墨效果
- 添加发光粒子和数据流线

### 7.2 数字龙舟动画
- SVG绘制龙舟形状
- 船头使用传统木质纹样渐变
- 船尾使用数字粒子渐变效果
- GSAP控制龙舟从左侧驶入动画

### 7.3 地图可视化
- D3.js绘制中国地图轮廓
- 30%透明度，内部填充传统文化纹样
- 全球地图使用SVG绘制，三个平台发光圆点节点
- 连接线形成全球传播航线动画

### 7.4 数据河流动画
- CSS动画模拟三条彩色河流
- 红(YouTube)、紫(TikTok)、绿(Facebook)三条河流
- 河流逐渐汇聚形成数字龙舟形状

### 7.5 数字增长动画
- GSAP控制数字从0增长到真实数据
- 3个平台→6534条内容→5236条评论
- 逐字显示效果

### 7.6 3D旋转地球
- CSS 3D变换实现地球旋转
- 深蓝渐变海洋，半透明陆地
- 传播节点按传播量显示大小

### 7.7 金色航线动画
- SVG路径动画
- 从中国出发连接海外节点
- 鼠标交互弹出玻璃拟态信息框

### 7.8 数据龙舟图
- SVG绘制横向龙舟
- 四部分面积对应数量（节庆471、竞技407、源流271、文化94）
- 逐段亮起动画效果

### 7.9 算法筛选器
- CSS动画模拟数字漏斗
- 数据粒子流动效果
- 左侧完整文化→中间过滤→右侧输出结果

### 7.10 四象限图
- D3.js绘制散点图
- 横轴：文化解释程度(低→高)
- 纵轴：传播热度(低→高)
- 四个区域分别显示不同类型内容

### 7.11 文化认知漏斗
- SVG绘制漏斗形状
- 从Dragon Boat(95%)到Miluo(5%)逐层渐缩
- 每层宽度动态计算

### 7.12 关键词云
- D3.js绘制
- 按频率显示大小
- 颜色区分文化距离

### 7.13 滚动触发动画
- IntersectionObserver监听元素进入视口
- 触发对应图表动画
- 平滑滚动过渡效果

### 7.14 性能优化
- Canvas渲染复杂动画
- 虚拟滚动处理大量数据
- 懒加载非首屏资源

## 8. Color Variables
```css
:root {
  --color-dragon-red: #FF4D4F;
  --color-china-gold: #F9C74F;
  --color-digital-blue: #4CC9F0;
  --color-lake-green: #43D9C5;
  --color-algorithm-purple: #9B5DE5;
  --color-vitality-orange: #FF9F1C;
  --color-dark-bg: #0F0F23;
  --color-dark-blue: #1a1a3e;
}
```