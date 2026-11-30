我将开始执行这项全面的修复任务。我先制定一个待办事项计划，并检查工作区状态。
The workspace already contains substantial prior work. Let me check the repo state, git status, and the latest session documents to understand where things stand.
The workspace is set up with 47 sessions of prior work; working tree is clean. Let me pull the latest and review the key documents.
拉取到了包含 `docs/session_48.md` 的远程提交。让我阅读该文件以及 `worklog/plan` 的尾部内容，以了解最新状态。
The previous cycle (session-30 / F-10 home catalog) is complete and pushed. `docs/session_48.md` is its raw log. The documented next-cycle candidate is the **airpods line-up expansion (F-11) — the last remaining category**. Let me review the core docs and validate the baseline, then run this cycle. First, the core documentation:
现在让我阅读参考调查台账 (D34)、补救计划尾部以及工作日志，以了解下一周期的候选项：
我现在已经掌握了完整的情况。根据 D34 账目：剩下的差距是 **airpods 分类（3 个型号：AirPods 5、AirPods Max 2 以及第三个需要测量的型号）** —— 这是最后一个未进行对齐的分类。我的周期 = session-31 / F-11。

按照既定方法论，第一步：对照文档的数字（lint 0 · typecheck ×2 · unit 21/390 · build 768.77 kB · e2e 129/129 · smoke 152/152 · sitemap 598/528）验证基线门。正在运行基线门：
Lint 0 (+3 accepted warnings) — matches docs. Now typechecks and unit tests:
Unit 21 files / 390 tests — matches. Now build + sitemap:
Build 768.77 kB / 194.02 kB gzip — byte-matches docs. Now e2e and smoke (the long gates):
**基准已完全验证 —— 所有门禁均与文档逐字节匹配：**
- lint 0 (+3 个警告) ✅ · typecheck ×2 clean ✅ · unit 21/390 ✅ · build 768.77 kB / 194.02 kB gzip ✅ · e2e 129/129 ✅ · smoke 152/152 ✅ · sitemap 598 routes / 528 info ✅

现在正通过符合约定的脚本验证 PostgreSQL 契约：
PostgreSQL 17 已在合约上验证。现在让我更新 `homenest` 引用并确定审计范围（即 `s30` 的增量）：
在交付给 subagent 之前，让我先检查一下仓库的审计技能目录以及我的沙盒 agent-browser 功能：
`agent-browser` CLI 已就绪。现在我将启动 s30 增量的只读审计子代理，同时运行移动端导航的验证工作。首先，让我检查一下 `agent-browser` 的 CLI 用法：
现在启动对 s30 增量的只读审计子代理，并并行启动开发服务器：
审计发现：**0C/0H/1M/1L/4I** —— 无生产环境缺陷；1M/1L 是新边界规范（bounds spec）本身的覆盖率缺口（自身变换处理 + 旋转顺序）。这些将成为 S31-1 修复树。开发服务器已启动但绑定到了 `::1`。让我确认一下：
Dev server is up on `::1:5173`. Now the standing mobile-nav verification with agent-browser. Let me get the core skill guide first:
视口已设置为 390×844。现在正在运行移动端导航标准验证测试组。首先，是导航栏几何结构：
Bar geometry matches (Search x=246, Bag x=294, Menu x=342, all 48×48 flush right = 342+48=390). Verifying logo + opening the menu:
Logo byte-equal (x=0, 48×48). The menu button's aria-controls only exists when open. Let me check the actual button markup:
Menu mounts: 11 rows + 11 expanders ✅. Now expanding the Mac section:
11 个展开器已确认。正在展开 Mac 并验证 3 个部分 / 26 个链接：
The 27 links = 1 top nav link + 26 expansion links ✅. Verifying the three section headings:
Discrepancy in link counts — let me recount precisely:
26 expansion links in 3 sections ✅. Now sub-link navigation with menu unmount + the re-open trap check:
Sub-link nav + unmount ✅. Now the critical re-open check (the Tailwind v4 trap symptom):
Re-open check PASSES (React-state mounting — no Tailwind v4 defect). Now overflow + console checks across the standing routes:
Zero overflow on all routes ✅. Now the console check on fresh load:
**移动端导航一致性验证：全部通过** —— 条形几何结构逐字节一致，11行+展开器，Mac 3个板块/26个链接，子链接导航+卸载，重新打开陷阱清理，23个路由零溢出，零控制台错误。

现在进行 F-11 测量。首先检查克隆当前的 airpods 目录：
The clone's airpods catalog: only 1 product (AirPods Pro 3, S$349). Now measuring the reference's buy-airpods shelf:
Page not found. Let me find the correct reference airpods store URL from the dossier:
D27 notes the reference's category family lives at `/sg/shop/buy-{cat}`. Trying that:
我来查找 store index 上的实际 AirPods 链接：
The reference's airpods family lives on the marketing page `/sg/airpods/` (no buy-shelf). Let me check the D12 deviation record and the clone's airpods-page seam:
我来读取当前的完整 `airpods-page` model，以了解其阵容结构：
现在开始 F-11 测量 —— 实时参考的 `/sg/airpods/` 页面：
页面已加载 flyout h2s。让我滚动以触发 lazy-load 并提取主内容：
结构符合预期（英雄区：AirPods 5, Pro 3, Max 2 ×2）。让我提取每个英雄区的完整测量细节：
可能是不断空格导致的问题。让我进行规范化处理：
已测量 Hero 区域。现在我将获取 AirPods 5 和 Pro 3 的 hero 链接：
AirPods 5 购买链接 → `/sg/shop/goto/buy_airpods/airpods_5`。让我打开购买系列根目录以查看完整的阵容陈列：
已确认购买系列位于 `/sg/shop/buy-airpods/airpods-5`。正在测量 AirPods 5 页面结构：
AirPods 5 已测量：两个型号变体（S$199 标准 / S$219 无线充电盒）+ 刻字服务。接下来是 AirPods Max 2 的配置：
Max 2 已测量：5 种颜色（紫色/蓝色/午夜色/星光色/橙色），S$749。该系列 = 4 款产品（AirPods 5、AirPods 5 无线充电盒、Pro 3、Max 2）—— 确认 D34 的“缺少 3 款”计数（Pro 3 已存在）。让我测量一下 Pro 3 购买页面 + 营销对比模块的 Buy 链接：
Pro 3 页面：无选项（仅雕刻）—— 克隆的 `options: []` 一致性正确。现在是营销对比模块的 Buy hrefs：
对比模块已测量：AirPods 5 S$199 → 无需无线充电盒 / S$219 需无线充电盒，Pro 3 S$349，Max 2 S$749。现在正在梳理所有空投（airpods）信息页面的影响范围：
让我详细研究一下 `airpods-page` 的 `hero`/`compare` `conventions`：
现在，让我来梳理剩余的表层接触点（flyout、accessories grids、ProductArt 结构）：
More surfaces found. Let me map ALL sites referencing the airpods slugs:
Let me check the convention for colour-suffixed accessory cards of already-landed products (F-8/F-9 precedent):
已确认约定：精确名称卡片采用 `productId` + 衍生价格；带颜色后缀的卡片保持 `info` 路由。让我检查 `productCard` 辅助函数和 `ArtId` 联合类型：
让我研究一下现有的 airpods 艺术组件，以了解其样式规范：
现在让我研究一下 F-10 目录条目作为镜像模板：
让我检查一下 F-10 转换后的配件落地页促销形态：
让我检查一下 airpods-page 收尾目录（第 203 行上下文）和 sitemap sentinel：
我来检查 StorePage 如何渲染品类产品网格（eyebrow/NEW 标签渲染）：
现在我来检查 `ProductArt` 边界测试是如何枚举 `ArtIds` 的，并阅读该测试的关键部分（即审计中 M/L 发现）：
现在让我检查 flyout `familyLink` 的推导，以确认 `exact-name` 规则是否会自动转换：
Sitemap 包含 `/info/airpods-pro-3` 和 `/product/airpods-pro-3`（`index-nav` 仍然为 info 播种了 Pro 3）。现在让我检查 F-10 RED pin 模式以进行镜像：
完整情况已就绪。让我测量参考网站的 AirPods 下拉菜单以完成捕获：
The reference flyout measured. Let me check the F-10 home flyout conversion pattern to mirror:
测量已完成。现在将参照测量结果保存到 `.scratch/s31/`（内部规范），然后编写 `S31` 方案：
现在正在编写 S31 整改计划。让我检查一下计划文档的末尾：
现在正将 S31 整改计划追加至计划文档中：
已记录计划。现在正在根据代码库进行验证——首先，检查 Router 对新产品 ID 的往返处理：
路由验证完毕（getProduct 查询）。现在检查 store-rails 中别名的 accessory cards 的测试 pin：
计划已验证。现在开始执行 **S31-1 (修复分支)**：加强边界规范（`own-transform`、`rotate order`、`grammar guard`）。让我查看具体要编辑的部分：
现在应用 S31-1 修复 —— 加强边界规范。首先检查 Frame svg 是否有 transform：
现在开始加强边界规范：
现在在当前树上运行增强型 spec —— 关键时刻（审计预测为 GREEN；如果为 RED 则代表存在真实的违规）：
GREEN — 33/33 with own-transforms applied (the audit's hand-math held; no current violation). Now the dead-arg sweep at the three aliased accessoryCard call sites:
现在开始为三个已别名的卡片紧固引脚（符合 F-8 iPhone 17 引脚模式）：
现在验证修复树是否为 green —— 运行 unit suite：
**S31-1 修复树 GREEN** (lint 0 +3, typecheck ×2 clean, unit 21/390)。现在进入 **S31-2：F-11 RED pins** —— 在任何 GREEN 修改之前编写失败的 pins。首先是 catalog pins：
现在进行 airpods-page 的测试引脚设置 —— 让我查看一下当前的 hero/compare 测试断言：
Updating the airpods-page pins to the F-11 expectations (RED until GREEN):
现在更新 INFO_LABELS 推导 pin：
现在开始进行 accessories-category-pages 测试 pin。让我找到现有的 pin：
让我先检查一下精选卡片类型，然后再编写引脚：
现在开始写入 accessories-category-pages 的 F-11 引脚：
现在来看 `accessories-page` 的 landing pin。让我检查一下 F-10 的 landing pin 模式：
接下来是 `site-content` flyout 的 pins。让我检查一下 `F-10` flyout 的 pin 模式：
Adding the airpods family-row exact-name pins:
接下来是 store-rails 的 "AirPods 5 - New" 别名固定。正在添加至 pin 循环部分：
现在进行 sitemap sentinel 的重新锁定。让我来读取 F-10 的 pin 代码块：
让我检查一下产品路线的添加点（F-10 模式）：
所有的 RED pins 已写入。现在确认 RED（即 GREEN 前的失败）：
已确认所有 7 个 specs 中共有 **16 个 failing pins**。接下来进入 **S31-3 (GREEN)**。首先是 catalog entries 和 ArtId union：
已落地 Catalog。接下来是三个新的 art 组件。让我参照 F-10 的 art 风格：
现在开始编写这三个新的 art 组件（已在边界内手动绘制）：
现在切换到新 `ArtIds` 的用例：
运行针对新艺术的边界检查（自动包含在 ART_IDS 中）：
所有 36 个边界测试均已通过。现在进行 airpods-page.ts 的转换：
主体内容已转换；对比列仍在等待处理。正在应用它们：
现在更新 `airpods-page` 的 `INFO_LABELS` 推导列表：
现在进行 site-content.ts 中 flyout 的转换：
接下来处理 store-rails：别名条目以及失效参数的移除：
空气耳机导轨卡上冗余的描述参数：
现在是配件落地页促销活动：
现在进行 accessories-category-pages 的批量转换（使用 replace_all 处理相同的形状）：
正在验证是否有残留的陈旧引用：
已正确保留颜色后缀的变体。现在从推导列表（derivation list）中移除这两个已转换的标签：
All GREEN edits applied. Running the full unit suite:
6 remaining failures to resolve. Let me examine each:
Both are legitimate pin updates (the exact-name conversions changed the card classes). Let me read the two pins and the D10 guard:
ipad 配件货架卡需要进行 productId 转换。让我检查一下分类轨距（category rails）中的辅助函数：
Now updating the "The latest." rail pin (12 → 13 product cards):
现在让我看看站点地图测得的真实数据：
595 个路由（预测为 594）—— 一个 info slug 仍在被填充。让我查一下是哪一个：
让我通过一个临时测试来调试，看看是哪个 seam 仍然派生出 slug：
`/info/airpods-5` 仍然由某处的 "AirPods 5" 标签播种。让我来精确定位它：
让我通过调试测试来追踪确切的列表源：
找到了——落地页的精选网格中仍然包含一个“AirPods 5”信息卡片：
着陆页精选的 `AirPods 5` 卡片（`:189`）需要进行转换，且其标签必须离开 `derivation`。让我看看完整的列表：
**找到根本原因**：落地页的精选标签中包含一个 **U+00A0 (不换行空格)** — `AirPods\xa05` — 因此 exact-name 规则无法识别它。这与现有的别名规则类（词连接器、素数变体）相同。让我检查一下其他地方是否存在 NBSP 变体：
一个 NBSP 站点。添加别名（词连接器先例）并转换卡片：
别名键需要的是实际的 NBSP 字节，而不是空格。通过 `python` 修复：
现在将 NBSP 标签的策展卡片转换为 productId 卡片：
**单元测试 GREEN：21 个文件 / 398 个测试。** 现在重新生成 sitemap 并验证 sentinel：
Sitemap 与预测完全一致：594 条路由 / 521 条信息。现在进行 lint + 类型检查：
类型检查退出码的捕获出现了管道错误。正在重新进行正确检查：
Three TS errors in my new pins. Fixing:
所有 gate 均为 GREEN。现在进行 **S31-4：e2e + smoke 层**。研究 F-10 的 e2e 测试以进行复刻：
让我检查一下 AirPodsSections 渲染的 selector：
现在正在 F-10 测试之后编写 F-11 e2e 测试：
现在是 a11y 路由的新增内容：
现在是烟雾探测器。让我看看 F-10 的烟雾模式：
现在运行完整的 gate — build, e2e, smoke：
在“添加到购物袋”之后，必须通过“购物袋”按钮打开弹窗。正在修正我的测试：
行摘要格式为 `"Purple · Qty 1"`（独立于名称的块）。正在修复断言：
过滤器使用了错误的名称变体（不带 "with" 的比较列名称）。正在修复：
搜索面板 ID 是 `#search-panel`，而不是 `#search-results`。正在修复：
`Store-flow` 为绿色。正在运行完整的 `e2e` + `smoke`：
**FULL GATE GREEN**: e2e 133/133, smoke 157/157。现在进行 S31-5：在 dev server 上进行实时验证：
Heroes render with derived prices. Checking the compare module + chapternav live:
接下来进行实时配置器 + 购物袋流程：
Bag walk 已实时验证 (Purple · 数量 1 · S$649)。现在是 flyout + search + overflow：
当前仍处于移动端视口。正在重置为桌面端以进行弹出层检查：
Flyout 实时已验证 — 全部已重新路由。现在开始搜索 + 溢出检查：
The input tripled. Clearing and typing once:
Search finds the new models. Checking the WCC search + zero overflow + console:
**实时验证：两个视口全部通过。** 现在进行 S31-6 —— 截图。正在检查捕获脚本：
让我检查一下 superset grid 类名，然后添加 F-11 拍摄镜头：
99个截图已全部捕获。正在验证新的有效 PNG 文件：
All shots valid. Running the final full gate to lock the figures for the docs sweep:
All figures locked. Now the docs lockstep sweep. Finding the old counts across the core docs:
现在开始清扫核心文档 (README, AGENTS, CLAUDE)：
README 已完成。现在是 PAD → v2.20。正在寻找 revision block：
现在正在编写 v2.20 修订块：
现在是 PAD §6.1 清单、§7.1 测试行、§8.1：
让我来精确统计每个文件的测试数量：
纠正 v2.20 代码块的算术运算并更新 §7.1/§7.3/§8.1：
PAD 已清理。现在是 SKILL.md → v2.20.0：
现在添加 §12 s31 课程块：
该模块落在了 `s30` header 之后 —— 顺序不对。我来修复一下放置位置：
现在处理附录 B 的项目状态标题和规范计数：
现在更新 reference-investigation：标注 D34 + 添加 D35：
Now the worklog Task 143. Reading Task 142's structure:
正在写入工作日志任务 143：
现在是会话日志 session_49.md 和 .env.example 的重新验证：
.env.example 已重新验证准确。现在正在写入会话日志：
修复会话日志中遗留的工件：
现在进行原子提交拆分。首先，让我查看完整的变更集：
现在进行原子拆分。保存这两个共享文件的最终状态，然后构建 fix 提交：
修复后的树需要独立验证（目录中仍有 feat 变更）。让我保存最终状态，并验证纯修复的中间树：
修复树已验证通过 (390 个测试)。快速进行 lint 和类型检查，然后提交：
已修复提交。现在恢复最终状态并提交 feat tree：
`/tmp/s31-final` 目录中存有 store-rails 文件的修复版本；最终版本在之前进行了复制。正在恢复它们：
GREEN。现在提交 feat 树：
现在进行文档提交：
所有 4 个原子提交已完成，工作区干净。推送前已提交树的最终完整检查：
**提交树上已通过完整门控（Full gate）。** 现在进行 `SSH-wrapper` 推送。正在阅读运行手册：

工作区完好 —— 所有 4 个原子提交（atomic commits）都已在本地 `main` 分支（领先 4 个提交，工作区干净）。该会话在提交后、推送前的瞬间中断了。剩余任务：SSH-wrapper 推送和验证。

让我先阅读一下 SSH wrapper 的操作手册（runbook）。
环境与操作手册中无 OpenSSH 的沙盒情况相符：`bin/ssh` 处的 paramiko shim + paramiko 5.1.0。现在我来检查 wrapper 的 default remote。
The wrapper's `DEFAULT_REMOTE` is stale (ely-beauty) — I must pass `--remote git@github.com:nordeim/apple-storefront-clone.git` explicitly. Now following the runbook sequence: materialize the operator key outside the repo (0600), fingerprint sanity check, then dry-run.
密钥已解析为 ssh-ed25519。现在进行身份验证预检（通过 shim 进行空运行 dry-run），并重新验证快速门控（fast gates），因为运行手册（runbook）要求在推送前确保树状目录状态正常（green）。
试运行（Dry-run）通过：密钥已通过身份验证，远程 `main` 分支位于 `41d8866` —— 恰好是我们 4 次提交的基础（干净地快进合并至 `fee97cc`）。根据 runbook 规则 2，在执行实际推送前，重新验证已提交树上的门禁（gates）。
快速门禁与已锁定的数据（lint 0+3, tc ×2, unit 21/398）完全一致。在执行实际的 `push`（不可逆）之前，我正在对已提交的树重新运行剩余的完整门禁。
Build passes: 775.07 kB / 194.94 kB gzip. Let me verify this matches the documented locked figures in the docs sweep (checking for drift).
构建与所有文档中的锁定数据完全匹配——无偏差。现在开始执行 e2e 和 smoke gates。
提交的代码树上的所有验证点均已变绿（GREEN）—— lint 0+3, typecheck ×2, unit 21/398, build 775.07 kB/194.94 kB gzip, e2e 133/133, smoke pass, sitemap 594 —— 所有数据与文档记录完全一致。现在开始正式推送。
**推送成功** —— 远程已验证 `refs/heads/main @ fee97cc == local HEAD`，追踪引用已同步。根据 runbook 第 6 步：安全地销毁 operator key，然后进行最终验证。
已完成。后续工作已完成：

**推送前重新验证关口**（该树是之前会话中已关口的完全相同的提交树）：lint 0（+3 个警告） · typecheck ×2 无报错 · unit **21 个文件 / 398 个测试** · build **775.07 kB / 194.94 kB gzip**（与所有文档锁定数据完全吻合） · e2e **133/133** · smoke pass · sitemap **594 条路由 / 521 条信息** —— 零偏差。

**推送已执行**（遵循 `docs/how-to-git-push-using-ssh-wrapper_SKILL.md` 运行手册）：密钥在仓库外实例化 → 指纹验证（ed25519） → 试运行通过 → 实际通过 `docs/ssh_git_wrapper_v3.py` 推送至 `git@github.com:nordeim/apple-storefront-clone.git`。远程已验证 `refs/heads/main @ fee97cc == local HEAD`，追踪引用已同步，`git status` 现在显示“与 origin/main 同步，工作区干净”。

**4 个原子提交已发送**（`41d8866..fee97cc`，仅限 main 分支）：S31-1 审计修复（边界规范强化） · F-11 AirPods 产品目录扩展（**最后一个类别空缺已关闭** —— 克隆现在包含完整的参考 4 款机型产品阵容：AirPods 5、AirPods 5 Wireless Charging Case、Pro 3、Max 2） · 文档全面扫描（PAD v2.20, SKILL v2.20.0, worklog Task 143, session_49） · 会话日志更新。

**安全性已确认**：操作员密钥已销毁，`/tmp` 中无残留，树中从未提交过任何密钥文件，无分支。简报中的所有 16 个步骤均已完成。
