拉取成功：新增了两个 commit，带来了 `docs/session_20.md`（即 session-16 的聊天记录粘贴）。HEAD 指向 `d3f860a`，工作区干净。正在读取新的会话日志：
`session_20.md` 是我上一个会话的聊天日志粘贴 —— 没有新的操作员指令，只有常规的循环。这是 **session-17 周期**。我的日志为 `docs/session_21.md`，工作日志任务 129。让我重新审阅核心文档 —— 首先确认除了 `session_20.md` 之外，自上次推送以来没有其他更改，然后重新阅读核心文档：
CLAUDE.md 已重新阅读。现在开始基准检查 + PG 检查。该代码树与我进行全量检查并推送的版本在字节上完全一致（仅添加了 session_20.md，且已从各个关卡中排除），因此这应当能够完全复现文档中记录的数据：
Fast gates byte-match. Now e2e + smoke + PG state:
e2e 85/85，smoke 52 已通过（这“2”个匹配是“console errors/warnings: none”这一行——正在验证）。沙盒回收后，PG 已停止运行。正在检查 smoke 匹配和 PG 布局：
冒烟测试确认 52/52（这两个匹配项是一个名为 "validation errors shown" 的通过测试，以及 "console errors/warnings: none"）。设置脚本是幂等的——正在运行它以重启 PG：
PG 已就绪。基准线完全匹配文档。现在开始审计阶段 —— 检查技能目录并确认 `homenest` 参考：
现在让我重新阅读 `web-application` 审计技能以启动只读审计子代理：
方法论已更新。正在对会话 16 的增量（审查修复 + 娱乐系列）启动只读审计子代理，然后我将自行并行运行实时奇偶校验：
审计发现了**一个 Medium 级别的 repo-contract 违规（M-1）**：我在上一个周期追加的娱乐性 CSS 块位于 `@layer components`（该层在第 673 行关闭；规则为 674-767 行）**之外**——这是一个潜在级联陷阱（AGENTS.md trap #5），以及 L-1/L-2 测试覆盖缺口和四个 Info 级别的整理任务。现在进行实机对等测试。启动开发服务器并检查工具：
5173 端口被一个僵死进程（Zombie）占用（连接返回 000），所以 Vite 绑定到了 5174。正在查找并清除这个僵尸进程：
这是上次会话中残留的 Vite 进程，仅绑定到了 IPv6。正在将其终止，并使用干净的实例在 5173 端口重新启动：
The dev server bound to `localhost` → `::1` only (the AGENTS.md trap #2 host behavior). Restarting with `--host 127.0.0.1`:
开发服务器已启动。现在开始标准移动端导航验证，分辨率为 390×844：
服务器再次宕机了——正在检查日志：
The server process died between calls. Testing persistence behavior explicitly:
The sandbox now reaps background processes at call boundaries (vite dies; the agent-browser daemon's page state survives). I'll batch each measurement: server + browser work in one call via a helper script:
Helper works, viewport persisted at 390×844. Running the standing mobile navigation verification:
Bar byte-equal to the pins (logo 0/48, Search 246, Bag 294, Menu 342, 48px bar; the w=0 entries are the cascade-hidden desktop links — static classes, not JS-toggled). Now the menu state machine:
我的选择器遗漏了面板——正在读取实际的菜单组件以获取真实的选择器：
菜单确实已打开（aria-expanded 已设为 true）——我的测量选择器写错了。正在使用实际的 DOM 结构（`#mobile-menu`）进行重新测量：
The button only carries `aria-controls` while open — using the stable `aria-label` instead:
Menu geometry byte-equal to the pins (top=48, h=796, rgba(22,22,23,.98), 11 rows + 11 expanders). Now accordion + sub-link navigation + console errors:
Mobile navigation standing verification **CONFIRMED WORKING** — bar byte-equal, accordion state machine intact, sub-link navigates with title update and menu unmount. No Tailwind v4 defect. Now scoping the session-17 feature on the live reference — what the services chapternav chips link to:
这七个 chip 是独立的按服务划分的营销页面（`/sg/icloud/`、`/sg/apple-tv/`、`/sg/apple-music/`、`/sg/apple-arcade/`、`/sg/apple-fitness-plus/`、`/sg/apple-podcasts/`、`/sg/apple-books/`）。正在测量其中一个以确定范围——从 Apple Music 开始：
Apple Music 包含 7 个部分，其中一个是 4.5k px 的图库 —— 属于重量级内容。在确定范围之前，正在测量所有七项以评估工作量：
所有七个页面都在 4.4k–15k px 之间 —— 在一个周期内完成全部七个内容会稀释测得的模型标准。在确定系列范围之前，我正在检查克隆项目中现有的营销页面模式以确认渲染器的复用情况：
这些页面映射到了克隆项目现有的 MarketingSection 语法（statement/cards/accordion/valueprops）。接下来将完整测量两个最轻量级的候选页面（Apple Books 和 Apple TV）——首先从 Books 开始：
Books 是一个干净的 5 部分结构，完美映射到了语法结构（hero → experience → device grid → FAQ → footer band）。现在进行电视（TV）开发：
TV 复用了来自娱乐家族的 fresh marquee 渲染器；Books 重用了营销语法。**D21 范围已确定：各服务 seam + Apple TV + Apple Books**（最轻的两个，最多渲染器复用；其余五个已记录为下个周期）。现在正在详细捕获 TV 的结构 —— hero、惰性区域（lazy section）和轨道（rails）：
TV 的顶部是一个 iCloud+ 促销栏 + 声明页首（hero） + 白色胶囊按钮（pills）。现在开始为两个页面编写结构化捕获脚本：
TV 映射完美：promo strip + hero，5-statement band，7 个精选卡片 + 2 个 marquee rails（复用娱乐渲染器），设备网格，FAQ 手风琴，交叉销售，结束 band。现在来详细提取 rail/featured 卡片：
Rail sets captured. Saving the full TV extraction + remaining pieces (featured 7, device grid, FAQ, statement bullets) to the scratch dir:
所有部分均已测量。快速查看 TV 的隐藏 s2 区块和 Books 的章节细节，然后我来编写计划：
Books 已完全捕获；TV 的 s2 是参考页面自身 DOM 中的一个空白占位符（已记录）。现在正在验证计划所需的三个实现约定 —— `goto-pages` 衔接模式、`route-title` 以及 sitemap 优先级：
约定已确认。正在检查娱乐 e2e 航章导航（chapternav）的 pin 码、flyout/页脚行种子，以及 chip 类上的任何 pin 码：
已验证 — 7-chip pin 仅计算标签（重新路由是 pin-safe 的），且 `.accessories-chip-dark` 可安全重命名。现在开始编写 session-17 修复计划：
计划已制定。正在针对代码库进行执行前验证：
验证发现计划中未包含的其他 "Apple TV" 信息种子 —— goto-pages.ts:553 和 marketing-pages.ts:1245/1276。正在检查这些上下文：
计划需要修订——de-seed 扫查必须包含 `marketing-pages` (Home 章节导航 + 目录) 和 `goto-pages` (`shopChip` + `GOTO_INFO_LABELS`)。所有这些在引用上都链接到了每个服务对应的页面，因此重新路由 = 保持一致性。正在检查 `route-title` 约定，然后修订计划：
已确认标题约定（`SERVICE_PAGE_TITLES` → "Apple TV - Apple (Singapore)"）。正在修改方案并修正扫描列表：
计划已通过验证并修正。现在开始 TDD 执行 —— 首先处理 S17-1：针对分层规则的冒烟测试防护（smoke guard）（RED 状态优先）。正在检查冒烟测试序列的结构：
正在编写 S17-1 守卫 —— 首先检查已编译 CSS 中的分层形式，以便针对实际情况进行测试：
已确认：`.entertainment-hero` 位于 50967，位于组件层之外（在 36185 处闭合）。正在将 RED 防护添加到冒烟测试集中：

工作区完好 —— HEAD `d3f860a`，修改了 `docs/REMEDIATION_PLAN.md` (+172，即 session-17 计划)。让我重新阅读一下该计划，并检查中断处的暂存/草稿状态。
计划文件共有 1,549 行；session-17 部分是新增的 +172 行。让我阅读一下该部分，以确切重构我之前的进度。
计划完整无损 —— S17-1 到 S17-17 全部具体明确，且仅有计划文件（plan file）被修改（还没有 RED guard 代码）。让我验证一下 scratch 捕获和 smoke test 状态，然后制定循环的 TODO 列表。
所有捕获均完好，S17-1 RED guard 尚未编写。正在制定周期任务清单：
**S17-1 — 先 RED。** 让我检查一下 smoke suite 的结构（是否/在哪里读取了 built CSS）以及 index.css 的块边界：
冒烟测试套件在 Node 中运行并读取 `dist/` —— RED guard 可以对编译后的 CSS 进行字节级检查。让我查看一下 I-4 分割规则、chip class 用法以及 dist CSS 的命名：
`rg` 中的 `-r` 标志是替换——已重新正确执行。现在在验证步骤中也需要重新构建 `dist`：
所有关联点已识别。先编写 RED 保护 —— 正在检查 smoke.mjs 的末尾以确定放置位置：
我的探测存在一个括号计数（brace-count）错误（从未统计图层的起始括号）。正在修复该探测，然后编写 RED 防护：
已确认当前 dist 上存在红色条件：layer 范围为 `522923..552823`，`.entertainment-hero` 位于 `567605` —— 在 layer 之外。正在编写红色防护：
正在针对当前的 dist build (陈旧但未分层) 运行 RED guard —— 必须失败：
RED 已确认 —— 两个 guards 都在 unlayered build 上失败。现在转为 GREEN：重构 CSS。正在读取完整的 entertainment block 以进行精确移动：
完整代码块已映射。正在执行 GREEN 编辑 —— 移动到 layer 内部、合并分割规则、重命名 chip 类：
现在更新组件类引用，并检查是否有其他提及：
重新构建并验证 GREEN：
S17-1 GREEN — entertainment rules 现已应用 layer 样式，且控制台无报错。快速全方位检查 + 新的冒烟测试计数：
单元测试 217/217，冒烟测试 54/54（新增 2 个防护）。正在检查 3 个 lint 警告 —— 需要确认它们是新的还是预先存在的：
已确认存在 3 个预先存在的警告（在干净的代码树中完全相同）。**S17-1 已完成。** 正在转至 S17-2 —— H-1 锚点：
`H-1` pin 位于 describe 之外，且仅遍历了 3 个路由。正在检查这六个营销路由 ID：
营销路线已确认：mac, ipad, iphone, watch, vision, home。正在修复 S17-2 —— 扩展已遍历列表并将 pin 移至 describe 内部：
现在运行此 spec 以尽早验证 S17-2：
**S17-2 已完成** —— 10-surface 遍历已通过。**S17-3** —— 定位 goto FAQ chips 上的 aria-pressed：
添加 aria-pressed 固定装置（S16-6 语义已被实现但从未固定）：
**S17-3 已完成。** 现在是 S17-4..7 (信息级项目)。正在定位所有四个触点：
已找到 I-1 和 I-2。正在读取确切文本，随后查看捕获脚本部分：
`iCloud+` 已由 marketing 目录植入 —— 该注释声明是错误的。正在修复 I-1：
现在处理 I-2 —— 修复截图脚本的截图说明，使其与实际交付的截图保持一致：
I-2 已完成。现在进行 I-3 —— 12 个原始 goto 字面量。正在定位它们：
实际扫描发现 22 个原始字面量，而计划中说是 12 个 —— 正在检查这些文件中现有的 `routeHref.goto()` 用法，以统一所有这些内容：
`routeHref.goto(id)` 是统一的工厂方法。在连接导入之前，存在循环依赖风险——正在检查 `router.ts` 导入了什么，与这些文件导入的内容：
导入关系图很清晰（router 只导入了 catalog；store-rails/accessories-category-pages 已经导入了 routeHref；marketing-pages 没有会导致循环依赖的导入）。正在检查现有的 factory 风格，然后应用所有替换：
已替换 22 个字面量 (1+8+13)，剩余 0 个。正在验证 `marketing-pages.ts` 中的导入插入点：
导入已干净地放置，typecheck 正常。正在再次确认 router↔marketing-pages 之间无循环依赖，然后运行 lint + unit：
I-3 已验证 —— 217/217（set-equality 保障证明了其值完全相同）。现在进行 I-5 —— 组件中的 reduced-motion 注释：
**S17-4..7 已完成。** 现在开始 D21 功能 —— S17-8 (seam，先执行 RED)。正在读取已捕获的测量数据：
已捕获所有测量数据。在编写 RED 规范之前，正在审查现有的 entertainment 接口规范：
正在检查营销页面的区域语法，以进行潜在的复用：
正在检查 INFO_TITLES 推导以及 `routeHref.info`/sitemap 的使用情况：
Router grammar 已确认。正在检查 TV cross-sell 目的地 (apple-tv-4k, airplay) 的目录产品和现有的 info slugs：
已在目录中找到 apple-tv-4k 和 airplay。正在检查 Books 合作伙伴 destination slugs：
没有现有的 `working-with-apple` slug。正在枚举与 Books CTA 相关的现有 info slugs，以便做出合理的路由决策：
正在检查 ENTERTAINMENT_INFO_LABELS 的确切结构（SERVICE_INFO_LABELS 所镜像的内容）：
存在两个路由歧义（图书 "Open the app" 的 CTA + 合作伙伴行）。正在检查 `apps-by-apple` 以及它在做出决定前的样子：
路由决策已锁定（记录为 D21 偏差）：`Open the app` → `#/entertainment`（SPA 中方案链接无效），合作伙伴 → 外部（既定模式），TV 促销/收尾 → `#/info/icloud`，交叉销售 → 产品 + 空投（airplay）路由。正在读取剩余的娱乐规范不变量以进行复用，然后编写 RED 规范：
该规范模式很明确。在编写 seam 之前，有一个缺口：TV 页面有 8 个测量的脚注链接，但它们的文本主体未被捕获。正在运行对这两个页面脚注文本的实时探测：
正在检查现有的捕获脚本是如何成功调用 eval 的：
之前的捕获直接使用了 Playwright。正在重写：
TV FAQ 答案 #5 在捕获中被截断了。正在精确地重新捕获完整的 FAQ 文本：
还差一项缺失的文本 —— Books feature 2 ("Pick up where you left off.") 的主体内容。最终精准捕获：
已捕获所有测得的文本。正在编写 S17-8 RED 规范：
已确认 RED 状态。现在开始进行 seam 实现：
17/18 通过 —— 唯一未通过（RED）的是 `routeHref.service`（属于 S17-9，符合设计）。现在进行 S17-9 —— 路由接口（router seam）。正在检查 `route-title.ts` 约定：
标题模式已确认。现在正在 router、route-title 和 App 中实现 S17-9。正在检查 App.tsx 的 switch 结构：
现在正在应用这三个 router-seam 修改：
现在是 route-title case 和 App.tsx case：
现在进行 `App.tsx` case 和 `router` 测试 pin。正在检查 `router.test.ts` 中 goto family 的 pin 模式：
**S17-8 + S17-9 已通过** (45 个测试)。现在进行 S17-10 —— 渲染器。正在研究娱乐跑马灯模式和跳转 FAQ 模式以便复用：
正在检查 GotoSections 的 FAQ 手风琴模式 + GotoPage/MarketingPage 页面结构：
正在检查 PageShell 和 MarketingPage 页面结构，然后编写渲染器：
正在编写渲染器 —— ServiceSections.tsx：
需要修复的顺序 Bug —— 必须在序列中渲染 featured+rails，而不是在最后：
现在是 ServicePage.tsx + App.tsx case：
现在处理 CSS 代码块 —— 但首先进行一次实时探测：测量 "See full line-up" CTA 以及 hero pill 的计算样式（仅靠视觉记忆是不准确的）：
测得的几何尺寸变更模型：promo/statements 位于 **dark** 单元（浅色文本，48px 左对齐语句）上，hero pill 18px 31px，"See full line-up" 是一个白色边框的 ghost pill。正在运行一次综合样式探测以处理剩余细节：
Books CTA 在透明的 computed bg 上显示为白色文本 —— 可能是深色的 hero tile。正在探测 parent-chain 背景：
`button-gradient` — 标准的蓝色药丸样式。现在正在检查要复用的现有 CSS 类 (marketing-accordion, goto-section-head)：
所有可复用的类已确认。正在 layer 内部编写 `service-*` CSS 块：
这个 CSS 有一个我的渲染器（renderer）尚未使用的 `.service-hero-blue` 变体——图书 hero 需要 light 主题。正在向 hero 模型添加一个显式的 `theme` 字段：
正在更新渲染器以遵循主题：
正在更新 spec 以锁定主题，并修复陈述文档注释（在黑色背景上左对齐，而非居中）：
`ServiceSections` 中存在类型注解错误 —— 正在修复：
Fast gate 已通过 — 238 个单元测试，构建大小 609.51 kB。对两个新页面进行实时视觉验证（单次调用批量处理：server + browser）：
两个页面对比所测量的模型均呈现像素级一致 —— 零溢出、零控制台错误、跑马灯暂停正常。存在一个一致性差异：Books hero 的标识是 34px，但测量值为 17px/600 的 eyebrow + 72px/700 的 statement。正在修补：
**S17-10 已完成。** 现在进行 S17-11 —— 路由清理。正在检查所有五个种子位置：
已定位到所有种子。正在检查 `GOTO_INFO_LABELS` 的定义，并确认哪些地方植入了 "Apple Books"（完整的 grep）：
`isInfoRouted` 过滤器会自动清理 derivation 中的数据。正在执行五项 sweep：
现在是站点内容 flyout + footer：
现在处理营销主页行和 goto 扫描：
现在执行 goto 扫除（shopChip + 移除 GOTO_INFO_LABELS 条目）：
正在将 SERVICE_INFO_LABELS 添加到 INFO_TITLES 推导（无漂移防护，不增加新的 slugs）中，然后运行单元测试：
这三个失败正是计划预测的 `set-equality guards`。现在逐一读取，以便进行精确修复：
已理解所有三个修复方案：(1) ROUTE_RE 增加服务路由形状，(2) "Apple TV" 离开 MARKETING_INFO_LABELS（不再 info-routed），(3) ENTERTAINMENT_INFO_LABELS 过滤为 info-routed：
现在从 `MARKETING_INFO_LABELS` 中移除 "Apple TV"，并过滤 `ENTERTAINMENT_INFO_LABELS`：
发现了更深层次的问题：娱乐页面的 Apple TV 服务板块的 learnCta 仍然指向现已失效的 `#/info/apple-tv`。在参考网站上，该链接指向的是单服务页面。正在重新路由：
找到了——来自实测抓取的 NBSP（U+00A0）。正在使用精确的字节进行修补：
S12-1 已通过。现在，spec 标签需要针对 TV learnCta 进行 D21 更新：
238/238 —— 但类型缩小（type narrowing）存在一个 TS 错误，且可能隐藏了一个 NBSP 问题：chapternav 标签本身可能包含 U+00A0。正在检查：
标签是常规空格 —— 比较有效。只有 TS narrowing 需要修整：
**S17-11 已完成。** 现在 S17-12 —— sitemap（网站地图）层。正在阅读 sitemap 模块：
现在处理 sitemap 规范用例和重新生成。正在检查当前的 sitemap 规范：
在 `goto spec` 用例之后，立即添加 `service-enumeration` spec 用例：
路由数量保持为 612。generate-script 的崩溃需要排查：
**613 —— 而不是 612。** 还有一个 info slug 遗留下来。正在排查哪个 seed 仍然包含它：
`site-content.ts:222` — 一个我遗漏的独立 flyout 代码块。正在检查：
Home 弹出窗口（flyout）中的 "More from Home" 模块也关联了 Apple TV —— 这是计划中 grep 遗漏的一个种子（计划与代码库不一致，已被扫描捕获）。正在重新路由：
**612 个路由，两个 slug 已取消列出，幂等，239/239 个单位。** 正在检查已提交的 sitemap 基准：
Sitemap 的 diff 完全符合预期（+2 服务，−2 信息，基准未变）。**S17-13** — e2e 测试规范。正在检查 axe 层级和娱乐 chip 的固定点（pins）：
现在正在编写服务页面 `e2e` 测试规范，并将这两个路由添加到 `a11y` 列表中：
现在是 a11y 路由 + marquee 处理、移动端循环以及娱乐 chip href 固定：
现在，娱乐芯片的 href 锚点和 smoke battery 路由：
**S17-13 已完成。** 现在进行 S17-14 —— 完整门禁检查：
两处修复已明确（promo link 下划线用于 axe，娱乐锚点更新）。正在获取第三个失败项的详细信息：
三处修复：我的测试循环错误地在两个 rails 上都断言了 "Timberlake"，promo link 在 axe 检测中需要添加下划线，并且 entertainment pin 需要进行 D21 更新：
现在处理娱乐 e2e Learn-more pin：
E2e 93/93。现在是 smoke battery：
**63/63 冒烟测试，零控制台错误。** 正在验证服务 CSS 是否也进行了分层（S17-1 课程）并收集用于文档同步的最终 CSS 统计信息：
所有服务规则已分层。正在扩展 smoke guard 以固定新的 family（变更可查覆盖范围）：
**S17-14 已完成 — full gate green** (unit 239 / e2e 93 / smoke 65 / sitemap 612 / zero console errors)。现在开始 S17-15 — 截图。正在读取 capture 脚本的尾部：
将 session-17 快照 (47-50) 追加到捕获脚本中：
正在一次性调用中运行服务器及全套捕获测试：
已捕获所有 50 个截图。正在验证四个新截图是否包含有效内容（非空白像素检查）：
像素检查和 DOM 验证已完成。**S17-15 已完成。**现在开始 S17-16 —— 扫描文档。正在查找所有需要锁步更新的计数值锚点：
所有锚点已映射。正在收集精确的锁步数值（e2e 分解、信息页数量）：
E2e: 68 个 pins + 25 个 axe = 93；smoke 65；info 页面 567。正在执行文档同步 —— 先从 README 开始：
接下来是 AGENTS.md 和 CLAUDE.md：
接下来是 DEPLOYMENT.md：
接下来是 PAD —— 修订块、树结构、检查清单：
正在添加 PAD v2.6 修订块并更新其 header/tree/checklist：
§7.1 似乎已过期（与 v2.5 版本的数据不符）。正在获取实际的单次文件分布：
正在应用所有 PAD 更新 — header、v2.6 区块、§7.1、§7.3：
现在处理 PAD 树 + §8.1 构建统计 + 新文件：
PAD 已完成。现在进行 SKILL 文件处理：
正在更新 SKILL — 版本、计数、`project_state`：
脚本在写入前已终止（原子操作）。正在修复模式并重新运行：
接下来是 reference-investigation.md —— D21 行 + gate ledger：
正在添加 D21 偏差行以及三个 session-17 分类账行：
接下来是 worklog 任务 129：
正在追加 worklog 任务 129：
现在开始编写 docs/session_21.md —— 正在检查现有的日志格式：
正在写入 docs/session_21.md：
所有文档已编写完成。正在重新验证 .env.example 并检查之前的 commit 分组规范：
已确认约定（修复 → 功能 → 文档+PNG → 文档日志）。多个文件混合了修复和功能的修改块（hunks）——根据 `session-16` 的经验，我将在拆分前进行备份，然后构建一个自洽的修复树：
在构建 `fix` 树之前，正在检查 `.scratch` 的 gitignore 状态：
`.scratch` 已被忽略。现在开始构建修复树——首先还原混合文件中的 feat 部分：
现在正在还原另外四个混合文件中的功能组件：
所有混合文件已还原。正在暂存修复文件，stash 其余部分，并验证修复树：
修复树已变绿（217 个单元测试 — 修改前计数，54 个冒烟测试，分层防护通过）。正在提交：
Stash 已成功弹出——但那 5 个混合文件已恢复到还原状态。现在正从备份中恢复完整的 feat 版本：
所有 5 个已恢复。正在暂存 feat commit（源文件 + 测试文件 + sitemap + capture script，不含文档）：
在 feat commit 之前对已恢复状态进行快速重新验证：
提交 3 —— 文档同步 + 计划 + 截图：
Commit 4 — 周期日志（session_21.md + 工作日志）：
4个原子提交已完成。对已提交的 HEAD 进行最终检查（tree == HEAD）：
**HEAD 门禁全绿** (239 unit / 93 e2e / 65 smoke / 612 sitemap idempotent / tree clean)。现在开始推送 — 密钥物化 + dry-run：
Dry-run 验证通过 — 远程位于 d3f860a，推送将推进至 3d1e89d。正在执行实际推送：
Session-17 周期已完整交付并推送。四个原子 commit 已上到 main（`d3f860a..3d1e89d`），远程已验证与 HEAD 一致，SSH key 已销毁。

**本周期的成果：**

1. **审计**（0 CRITICAL / 0 HIGH / 1 MEDIUM / 2 LOW / 6 INFO）：M-1 是上周期误加在 `@layer components` 闭合括号**之后**的 entertainment CSS 块（未分层 = AGENTS.md trap-5）——已折入层内，并新增一条 smoke 守卫对编译产物做字节级探针检查（旧构建上先证 RED）

2. **D21 特性 — 每服务页面**：`#/apple-tv` 与 `#/apple-books` 成为参考站的实测页面（七个 chip 中最轻、渲染器复用最多的两个；其余五个留作下周期候选）：
   - 新 seam `service-pages.ts`（类型化 section 模型，18 个 RED-first 测试）、路由 seam、`ServiceSections.tsx` 渲染器（复用 entertainment 跑马灯的 DOM 契约 + goto 手风琴模式）
   - 路由清扫中发现**计划自身的 grep 漏了一个种子**（Home flyout 的 More-from-Home 行）——sitemap 计数到 613 而非 612 当场暴露，正是计数锁步纪律在起作用
   - 最终 sitemap 保持 612（+2 service −2 info，幂等）

3. **最终门禁**：lint 0 · typecheck ×2 · unit **19 files / 239** · build **609.91 kB / 158.46 kB gzip** · e2e **93/93**（68 pins + 25 axe）· smoke **65/65** 零控制台错误；两页面在 1440×900 与 390×844 实测渲染一致、跑马灯暂停/恢复正常、零横向溢出

4. **文档锁步**：PAD → v2.6、SKILL → v2.6.0、README/AGENTS/CLAUDE/DEPLOYMENT/reference-investigation 全部计数更新，截图 47-50 新增，`session_21.md` + worklog Task 129 落档

**下周期候选**（已记录在日志中）：剩余五个每服务页面（iCloud+ 15.3k px 最重、Fitness+、Music、Podcasts、Arcade）、goto 子页面族、accessories INFO 债。
