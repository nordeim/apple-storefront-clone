工作区完好无损 —— session 的工作树中所有更改均未提交。让我看看整体情况，包括完整的未追踪文件列表和文档，以重建预期的提交分组。
Shell 的 cwd 在两次调用之间被重置了——我每次都需要明确的路径。让我重新检查一下实际的 repo 状态。
现在真正的状态已经清晰了：所有 53 个路径都未在 `main @ c6a9ca4` 分支上提交。让我重建来自会话日志、整改计划和工作日志 (worklog) 的预期原子提交分组。
会话日志记录了确切的交付计划：原子提交 `fix:` → `feat:` → `docs:` → 会话日志，通过 `docs/ssh_git_wrapper_v3.py` 推送，不建立新分支。让我来制定任务计划并验证剩余的工作。
The plan's blast-radius list confirms the grouping. Now let me examine the diffs of the mixed files (index.css, StaticPages.tsx, sitemap.test.ts, site-content.ts) to plan the hunk split, and kick off the fast gates.
index.css only shows 3 deletions — the entertainment CSS must live elsewhere. Let me locate it.
index.css 中缺少娱乐 CSS —— 这可能是由于之前中断的提交拆分导致的。让我在整个仓库中进行全面搜索，并检查构建了什么内容。
Let me inspect the actual index.css diff and the component to understand what state the CSS is in.
工作树中的 index.css 缺少了整个 entertainment CSS 代码块 —— 中断的 commit 拆分在仅重新应用了 dedupe hunk 后丢失了它。构建产物（来自绿色最终关卡）应该仍保留着编译后的娱乐规则。让我检查一下。
dist 是一个单文件构建（CSS 内联在 index.html 中）。让我检查一下它是否仍然包含娱乐规则。
构建后的 artifact 仍然包含 entertainment CSS。现在我将从 `dist/index.html` 中将其提取出来，并将其恢复到 `index.css` 中。首先，了解 CSS 是如何内联的。
859 条规则——与文档中记录的最终审查数据完全一致。现在让我提取与娱乐相关的规则，并找到它们在 index.css 中的原始位置。
The built CSS preserves source order. Let me extract the entertainment rules from the built CSS and determine their exact placement relative to the goto family and the reduced-motion block.
在手动重构之前，有一个更好的恢复途径：上一个会话提交然后重置了——那些悬空的 commit/blob 仍然存在于 git 的对象数据库中。让我来找回它们。
有两个废弃的提交。让我从两者中提取 `index.css`，并与工作树进行对比。
重置前的提交在对象数据库中保持完整。让我将它们与当前工作树进行对比，以找到确切的差异。
悬空提交 `a21643d` 包含字节精确的原始 94 行娱乐 CSS 代码块。让我验证完整的全工作树完整性与 mega-commit `10197aa`（其中包含所有内容）的对比，以排除其他丢失。
`git diff` 显示未追踪的文件不可见——让我哈希比对它们与已放弃提交中对应文件的差异，以确认字节完全一致的完整性，然后恢复 CSS 块。
All blobs verified — only the CSS block is lost. Restoring it byte-exactly from the dangling commit.
The working tree is now byte-identical to the fully-green final-gate tree. Now re-running the gates to confirm.
Lint 0 错误/3 个已接受，类型检查通过，217/217 个单元测试通过 —— 均符合文档中记录的图表。现在进行构建检查。
Build byte-identical to the final-gate artifact (578.72 kB / 152.10 kB gzip, CSS 859 rules, CSS bytes equal). Recovery proven. Now let me map the mixed files for the atomic split.
site-content.ts is mixed (2 audit hunks + 2 feature hunks); sitemap.test.ts is audit-only. Now StaticPages.tsx:
已确认所有三个混合文件。在构建中间状态之前，让我先查看一下 session-15 是如何在 `feat` 和 `docs` 提交之间分配截图/脚本的先例。
已确认 session-15 约定：capture 脚本随 feat commit 一起提交，PNG 和文档随 docs commit 一起提交，worklog 随 log commit 一起提交。现在让我构建 commit-1 的中间件。首先，安全地保存最终版本。
文件就在那里——这只是一个暂时的 shell 故障。正在重试：
Odd. Let me use absolute paths:
我自己的命名错误——文件已保存为 `.final` 后缀。并且失败的重定向将 `src/index.css` 清空为 0 字节。正在从备份中恢复：
index.css intermediate is byte-exact (blob b9295ae matches the original). Now the site-content.ts intermediate — removing the two feature lines:
site-content intermediate is audit-only. Now construct the StaticPages.tsx intermediate from HEAD:
正在将 S16-1/S16-2 审计修改应用于 HEAD 的 StaticPages.tsx（保持 EntertainmentPage 不变）：
中间部分已构建完成。快速检查一下 —— 在将中间树标记为历史验证过的审计状态之前，让我确认一下这些中间部分在内容上是否与历史记录完全一致，并检查最终树中 `EntertainmentGallery` 的状态：
中间体已验证准确。现在进行全中间树验证：将功能文件暂时移开（均可从 `10197aa` 中恢复），以便我可以对独立的 commit-1 树进行门控检查。
现在对独立的审计树进行门控检查 —— lint、typecheck、unit 和 build：
206/206 —— 精确匹配历史审计节点。现在构建中间树：
Intermediate tree verified green: 548.97 kB build, 206 unit, typecheck clean. Now commit 1 — checking the repo's commit body convention first:
约定是主题 + 丰富正文。现在暂存并创建提交 1（仅限审计集）：
提交 1 `9907392` 已合并。现在从 mega-commit blob 中恢复最终功能状态，并暂存提交 2：
工作区（wt）与所有代码路径的最终树完全匹配。让我确认一下已暂存的提交-2文件集是否完全正确：
The staged feature delta is perfectly atomic (index.css +94 only, site-content +2 only). Adding the capture script (feat-commit convention from s15) and committing:
Commit 2 `c5da6ae` landed. Now commit 3 — the documentation sweep + screenshots:
提交 4 —— 会话日志 + 工作日志：
所有 4 个原子提交（atomic commits）已合并，工作树干净。现在进行完整性检查：提交的树必须与已验证通过（全绿）的最终门控树（10197aa）字节等同：
HEAD is byte-identical to the fully-green final-gate tree (0-byte diff). Now the final gate on the committed tree — full e2e + smoke. Checking the playwright config first:
The config runs against the production build — but dist currently holds the intermediate build from my gate run. Checking the webServer command and rebuilding:
webServer 会自动重新构建。正在已提交的目录树上运行完整的 e2e 测试套件：
85/85 e2e —— 匹配已记录的图表。现在开始冒烟测试：
Full final gate green on the committed tree: 85/85 e2e, 52/52 smoke, sitemap 612 routes idempotent, zero console errors. Now the push — reading the wrapper instructions first.
说明文档很清晰。让我检查一下 `wrapper` 脚本的接口，以及沙箱中是否已有可用的 `ssh` 二进制文件或 `shim`（工作区中有一个来自之前会话的 `bin/` 目录）。
No `ssh` binary, but the paramiko shim is already deployed at `/home/z/my-project/bin/ssh` and paramiko 5.1.0 is installed. Verifying the shim, then setting up the key:
Shim verified. Now materializing the operator key outside the repo and sanity-checking it:
Key parses (ed25519). Dry-run push with the shim on PATH:
Dry-run green: auth works, remote main is at `c6a9ca4`, and the push is a clean fast-forward to `174f93f`. Real push now:
Push verified: remote main @ `174f93f` == local HEAD. Now shredding the operator key and doing final cleanup:
Key shredded. (The trailing ls-remote failed only because a bare git call has no SSH identity — the wrapper's own post-push verification already confirmed the remote ref.) Final local state check:
所有任务已完成。让我来更新最终的待办事项状态：
已完成。会话在提交拆分中途停止；以下是后续的处理工作：

## 中断恢复（先进行关键修复）
上一次尝试提交时留下了**工作区 `index.css` 中缺失的 94 行娱乐板块 CSS** —— 在拆分重构期间被丢弃了。我通过证据检测到了这个问题（`grep` 未发现任何 `entertainment-*` 规则），然后直接从 Git 对象数据库中悬空的预重置提交中恢复了该字节完全相同的代码块，并通过 blob 哈希值以及重建生成了**与最终关卡构建在字节上完全一致的编译 CSS（60,737 B / 859 规则）**进行了验证。未追踪的功能文件哈希值比对也与绿色（通过）超提交（mega-commit）完全一致 —— 无其他丢失。

## 原子提交（全部提交至 `main` 分支，不创建新分支）
- `9907392` **fix:** session-16 审计修复 —— H-1 死链、D11 扫除、ARIA/CSS/去重、sitemap 枚举锁定（在独立的中间树上进行了验证：206 个单元测试，构建成功）
- `c5da6ae` **feat:** 服务娱乐系列 —— 实测的 `/sg/services/` 页面（110 张卡片、走马灯、Apple One 板块）
- `dd58e29` **docs:** 文档同步扫查 + 46 张经 VLM 验证的截图
- `174f93f` **docs:** session-16 周期日志（`session_19.md` + `worklog Task 128`）

## 推送前的最终关卡
lint 0 错误 · 类型检查 ×2 · **unit 217/217** · 构建 **578.72 kB / 152.10 kB gzip**（字节完全一致）· **e2e 85/85** · **smoke 52/52**，控制台零错误 · sitemap **612 条路由幂等** · `HEAD` 字节完全等同于完全绿色的树（0 字节差异）。

## 已推送
`ssh_git_wrapper_v3.py` → `git@github.com:nordeim/apple-storefront-clone.git`，快速合并（fast-forward）`c6a9ca4..174f93f` 到 `main` 分支，**远程验证 == 本地 HEAD**，追踪引用已同步，操作员密钥已销毁。

移动端导航在 390×844 分辨率下已确认正常（栏字节与 Pin 码相同，手风琴效果正常，无 Tailwind v4 显示切换缺陷），娱乐页面在移动端和桌面端均已验证，`.env.example` 已在树中验证。下一周期的候选任务已记录在 `session_19.md` 中。
