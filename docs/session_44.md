I'll continue the apple-storefront-clone remediation task. Let me start by refreshing the workspace and reviewing the key documents.
The workspace exists from a previous session. Let me check git status and pull the latest changes.
新的提交已下拉：`docs/session_42.md` 是最新的会话文档。现在让我来查看关键文档。
该仓库处于 `6d2a793` —— session-27 周期已完成并推送（`session_41.md` = 我的日志，`session_42.md` = 操作员的聊天记录粘贴）。这开启了 **session-28 周期**。D31 账本列出了下一个候选对象：**iPhone 系列扩展（缺少 4 个型号）**。让我审查剩余的状态文档。
Session-27 cycle is complete and pushed. This begins the **session-28 cycle** — the D31 ledger names the **iphone line-up expansion (4 missing models)** as the next candidate. Let me set up the session plan.
现在让我根据文档中的数据，验证一下基准闸门。
Lint gate: 0 errors, 3 accepted warnings — matches. Now typechecks and unit tests.
Unit: 20 files / 342 tests — matches. Now the build gate.
Build: 746.75 kB / 189.57 kB gzip — byte-match. Now the e2e and smoke gates.
All baseline gates byte-match the docs. Now PostgreSQL re-verification.
The sandbox was recycled (processes don't persist). The script is idempotent — let me run it to restart PG.
PG 在合约上已验证。让我检查一下版本，然后启动 session-27 增量审计。
PG 17.12 已验证，homenest 参考已刷新。现在启动 session-27 增量的只读审计，并并行启动用于实时一致性检查的开发服务器（dev server）。
现在，我将启动针对 session-27 增量（只读）的审计子代理，同时启动开发服务器，以进行实时一致性检查。
Audit verdict: **0C / 0H / 0M / 1L / 3I** — sixth clean increment. The one Low is a real geometry defect: the `IpadMiniArt` body extends 20 SVG units past the viewBox floor (clipped bottom). Now the mobile-nav standing verification.
该脚本可复用于 session-28。让我创建变体并运行它。
All core checks pass — the 9 overflow "FAIL" lines are the known quoting artifact (actual value is `no-overflow` in every case). Let me run the supplemental Mac-expansion sections + console-errors check.
选择器需要修复。让我直接检查实际展开的 DOM 结构。
Mac 行已展开，包含 27 个链接。让我来获取该 section 的标题结构。
Mobile-nav standing verification: **ALL PASS** — bar geometry byte-equal, 11 rows + 11 expanders, Mac expansion 3 sections (Explore Mac / Shop Mac / More from Mac) with 26 links, sub-link nav + unmount, zero overflow on nine routes, zero console errors. No Tailwind v4 display-toggling defect.

Now the F-8 measurement — capturing the reference buy-pages fresh for drift-check.
我来创建 session-28 的捕获变体，并获取全部六个参考 buy-pages 以进行 drift-check。
The captures worked — the output is a JSON string (the eval return), same format as s27. Let me drift-check against the s27 captures.
All six reference buy-pages are **byte-stable** vs s27 — no drift. Now let me extract the buy-iphone first-shelf details to scope the F-8 gap.
The reference carries 6 iPhone models: Duo NEW, 18 Pro, Air, 17, 17e, 16. Let me check the clone's current iphone catalog.
The clone's iphone category carries **2 products** (iphone-duo, iphone-18-pro); the reference carries **6**. The F-8 gap is confirmed: **4 missing models** (iPhone Air, iPhone 17, iPhone 17e, iPhone 16). Let me measure the reference's configurator panels for the 4 new models.
让我现场测量一下参考配置页面，以确认这 4 个新机型。
iPhone Air measured: 4 finishes (Sky Blue, Cloud White, Space Black, Light Gold) + 256GB/512GB/1TB. Let me measure the other three.
All four measured. Now let me scope the blast radius — the seams seeding the four iphone slugs.
The blast radius is clear. Let me check the sitemap derivation surfaces and the current test pins.
让我验证一下当前 iphone first-shelf 的实时渲染，并检查 a11y 路由 + smoke 探针结构。
The F-8 gap is confirmed — the clone's iphone first shelf renders 2 product cards vs the reference's 6. Let me study the ProductArt conventions for the 4 new SVG components.
Let me check the RAIL_INFO_LABELS derivation to complete the sitemap prediction.
Blast radius is complete — 5 seeding surfaces for the 4 slugs, all converting in the same change. Let me check the existing test pins that will move.
我来检查一下 F-7 ipad catalog 条目，以确保 delta 约定的一致性。
Let me read the ProductArt switch to plan the I-2 exhaustiveness guard.
现在让我看看 IpadMiniArt 以进行 L-1 修复。
我已完成全部评估。现在让我将 session-28 的修复方案写入 REMEDIATION_PLAN.md。
计划已编写完成。现在开始针对代码库的计划验证过程。
计划已根据代码库验证完成。现在执行 **S28-1 —— 修复树**（审计的 L-1 + I-2）。
S28-1 的修复已应用。正在验证 tree 是否保持 green 状态。
测试运行异常终止 —— 让我重新运行以查看详情。
An esbuild service crash — likely resource pressure from the running dev server + browser sessions. Let me close the browser sessions and retry.
内存已释放（894MB → 2.8GB 可用）。正在重试测试。
S28-1 修复树状态为绿色（342/342，lint 0）。现在执行 **S28-2 — F-8 RED pins**。我来读取 F-7 pin 结构以进行对照。
现在正在写入 F-8 RED pins —— 从 catalog.test.ts 开始。
接下来是 `category-rails` 的 `RED pin`。让我先检查一下 F-7 的结构。
让我先确认一下当前 iphone 的首屏卡片标签，以确定确切的引脚（pins）。
Pin 是正确的。现在进行 `marketing-pages` 的 RED pins 测试 —— 让我读取那里的 F-7 pins。
现在正在写入营销页面 RED 的测试引脚。
接下来是 `site-content` 的 flyout RED pin。
现在是 store-rails 的 RED pin —— 即“iPhone 17”卡片的切换。
现在是 sitemap 的 RED pins。
6个规格文件已全部编写完毕。正在确认 F-8 测试点的 RED 状态。
RED 状态已确认 —— 6 个 spec 中有 10 个 F-8 pin 失败。现在进入 **GREEN** 阶段 —— 首先编辑 catalog。让我找一下 iphone-18-pro 条目的结尾。
现在正在插入 4 个新的目录条目和 ArtId 成员。
目录已完成。现在是 4 个 SVG 艺术组件 + `ProductArt.tsx` 中的 switch cases。
所有几何图形均在 `viewBox` 范围内。接下来处理这 4 个 `switch case`。
接下来是营销 iPhone 页面转换 —— chapternav、tiles、directory 以及 MARKETING_INFO_LABELS。
现在 `store-rails` 中 `iPhone 17` 卡片的 `dead-desc` 移除。让我检查一下 `accessoryCard` 辅助函数是如何处理该 `drop` 的。
F-7 模式：在调用处直接丢弃失效的 desc。我将使 helper 的 price 参数变为可选，并移除失效的 string。
所有 GREEN 修改已应用。正在检查单元测试套件。
单元测试套件通过 (GREEN)：**20 个文件 / 346 个测试** (+4 个 F-8 块)。接下来进行类型检查 (typechecks) 和站点地图 (sitemap) 重新生成。
**Sitemap: 595 routes / 531 info / 26 product — the net-zero prediction matched exactly.** Let me verify idempotency.
现在进行 S28-4 —— e2e + smoke 层。让我完整读取 F-7 e2e 测试以便进行参考。
现在正在编写 F-8 e2e 测试。
现在是 a11y 路由和冒烟测试探针。
e2e 和 smoke 层已完成。现在开始完整门控 —— build、e2e、smoke。
新的 F-8 测试中有一个 e2e 失败。让我看看细节。
严格模式冲突 —— “iPhone 17” 也匹配“iPhone 17e”。正在使用 `exact: true` 修复。
现在重新运行 F-8 测试，然后运行完整的 e2e 套件。
所有检查项已通过 (All gates GREEN)：e2e **125/125** (92 pins + 33 axe)，smoke **148/148**。我来测量一下文档扫尾的 CSS 数据。
CSS 字节完全一致 (85,718 B / 1,192 条规则) —— 新内容为数据。现在在两个视口上进行**实时开发服务器验证**。
The eight-card line-up renders live with clone-honest prices, zero overflow. Now the iPhone 17e configurator → bag walk.
Configurator renders with the measured option shapes. Now the Add-to-Bag walk.
购物袋已包含 "iPhone 17e Soft Pink · 256GB S$999"。现在开始进行 iPhone 营销页面磁贴和悬浮菜单的验证。
The tiles convert correctly. The flyout needs a real hover — let me use agent-browser's hover.
Flyout 在原生悬停时重新路由全部四个链接。现在进行移动端视口 (390×844) 和搜索检查。
移动端已验证。快速搜索其他新模型。
让我检查一下实际的搜索页面渲染结构。
搜索验证通过 —— 结果链接至 `#/product/iphone-air`。实时验证完成。现在进行 **S28-6 — 截图**（87 → 90）。
正在将 F-8 镜头 88-90 添加到捕获脚本中。
现在正在对最终分支进行完整的捕获脚本重跑（所有 90 张截图）。
所有 90 张 PNG 均已捕获。让我对新图片进行视觉检查。
在当前上下文中无法查看图像——让我进行程序化的非空白检查。
Let me do a rigorous unfiltered check for the smallest shot.
三张新截图均包含真实内容（未滤除的 9.4%/16.6%/20.3% 非空白区域）。**90/90 个有效 PNG。** 现在重新验证 `.env.example`。
`.env.example` 已验证为最新。现在进行 **S28-7 — 文档同步更新**。正在查找每个过期数据。
现在开始执行全量检查。先从 README 开始。
README 已更新。现在处理 AGENTS.md 和 CLAUDE.md。
我来准确核对一下 `a11y ROUTES` 的计数，以修正 "29 routes" 这个数值。
让我来获取确切的 e2e 划分（pins 对比 axe）。
让我获取确切的 Playwright 测试数量和拆分。
让我检查一下 pre-F-8 的路由数量（git）以获取准确的历史数据。
修复了 a11y 中 "29 routes" 的数据偏差（包含 s26/s27 时期的数据）——现在有 31 个路由。
Now DEPLOYMENT.md.
现在更新 PAD → v2.17。让我阅读一下修订记录。
现在正在扫描 PAD 正文的图表。
现在进行 SKILL.md v2.17.0 的更新。让我找一下它的关键部分。
sitemap 段落需要 F-8 句子前置于 F-7 历史记录之前。
接下来是 SKILL §12 的 s28 课时和附录 B 的计数。
现在正在添加 session-28 课程块。
The s26-era line-up parenthetical in the living lesson needs the s28 status annotation.
现在进行参考调查 D31 注释 + D32 行。
接下来是 worklog Task 140 和 session log。
现在开始 session log — docs/session_43.md。
文档检查已完成。现在进行提交前的最终全量门禁重新运行。
所有最终门禁均已通过。现在进行原子提交拆分——先进行变更集。
我来检查一下 s27 的提交拆分规范，以便完全照此执行。
The s27 convention is clear: fix → feat (code+tests+sitemap) → docs (+screenshots+script+worklog) → log (session doc). Let me construct the intermediate fix-commit state.
正在验证中间的 fix 状态是否为绿色，然后进行提交。
The commit itself carries HEAD's catalog (22 ArtIds) + the intermediate ProductArt — the working-tree error came from my uncommitted catalog. Let me verify the committed tree state.
The fix commit is verified green (342/342 at that tree — and the guard proved it catches missing cases). Now the feat commit.
所有四个提交都已在 `main` 分支上，工作区干净。现在进行 SSH-wrapper 推送 —— 先阅读 runbook。
Runbook internalized. Setting up the key (outside the repo) and verifying the shim.
Key parses as ed25519; the shim is in place. Now the dry-run.
Dry-run passed — remote at `6d2a793`, fast-forward to `0512dca`. Now the real push.
Push verified — remote @ `0512dca` == local HEAD. Now shredding the key and verifying via the independent https path.
The remote is verified via the independent https path: **`0512dca` == local HEAD, tree clean, key shredded.** The session-28 cycle is complete.
# Session-28 cycle summary — apple-storefront-clone

The repo's twenty-eighth remediation cycle is **complete and pushed** to `main` at `0512dca` (remote verified == local HEAD via the independent https path, operator key shredded, tree clean).

**Baseline + environment (all Verified):** Pulled tree (`6d2a793` = the pushed session-27 tree + the operator's chat-log paste as `docs/session_42.md`); every baseline gate byte-matched the docs — lint 0(+3), typecheck ×2, unit 20/342, build 746.75 kB, e2e 123/123, smoke 146/146, sitemap 595/535 idempotent. Rootless PostgreSQL 17.12 re-verified on the contract; homenest reference re-pulled.

**Audit (0C/0H/0M/1L/3I)** — sixth clean increment in a row. The one Low was a real geometry defect: `IpadMiniArt`'s body extended 20 SVG units past the viewBox floor (clipped bottom on the shipped art). Both the L-1 fix (family baseline `y=280 h=420`) and the I-2 recommendation (the `never`-assert exhaustiveness guard on the ProductArt switch) landed in S28-1.

**Mobile navigation (the standing focus):** ALL PASS at 390×844 — bar geometry byte-equal, 11 rows + 11 expanders, Mac 3-section expansion (26 links), sub-link nav + unmount, zero overflow, zero console errors. **No Tailwind v4 display-toggling defect.**

**F-8 — the iphone catalog line-up expansion (TDD RED-first: 10 failing pins across 6 specs):** the clone's iphone catalog grew **2 → 6 products** in the reference's measured card order (Duo/18 Pro kept; Air/17/17e/16 added), each with a working configurator in the reference's measured option shapes (iPhone 16 ships 128GB only, faithfully modeled), clone-honest pricing, and hand-drawn SVG art. **Sitemap: net-zero total — 595 → 595 / 535 → 531 info** (prediction matched measurement exactly; five seeding surfaces converted in one change).

**Final gates (Verified):** unit **20/346** · build **754.45 kB / 191.23 kB gzip** (CSS byte-identical) · e2e **125/125** (92 pins + 33 axe) · smoke **148/148** · live verification at both viewports (eight-card line-up renders; iPhone 17e configurator → bag walk completes with "Soft Pink · 256GB S$999") · screenshots **90/90**.

**Delivered:** 4 atomic Conventional Commits on `main` (`1eea911` fix → `c21286e` feat → `05dd1cf` docs → `0512dca` log), pushed via `docs/ssh_git_wrapper_v3.py` with the dry-run first. Docs swept in lockstep: README/AGENTS/CLAUDE/DEPLOYMENT, PAD → v2.17, SKILL → v2.17.0, reference-investigation D31-annotated + D32, worklog Task 140, `docs/session_43.md`.

**Next-cycle candidates on the D32 ledger:** watch (4 missing models) and home (2) line-up expansions — one per cycle, each needing its own measured capture + configurator + art; airpods (3) later; plus the standing deferred debt (the s22 pill-ternary flattening + hover states; Safari/Firefox real-device verification).
