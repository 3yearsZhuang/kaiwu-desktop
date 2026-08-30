# 澳龙操作清单 — 彻底删除 MyAgents 全家桶

> **任务**：删除 MyAgents、MoneyAI Agent、MoneyAI-Agents 三个桌面 AI 应用及所有残留数据。
> **执行人**：澳龙
> **日期**：2026-06-14
> **备份位置**：`D:/阿燚/全量备份-20260614/`（2.7G，已 `diff -rq` 核验 100% 完整）

---

## ⚠️ 执行前必读

1. **每一步执行完，记录输出回报 huang**
2. **遇到不确定的事停下来问，不要凭感觉继续**
3. **`rm -rf` 前必须 `ls` 确认路径正确**
4. **红线事项**见文末

---

## 步骤 1：检查应用本体是否已卸载

**先看这两个目录还在不在：**

```bash
ls "D:/MoneyAI Agent" 2>&1
ls "D:/MoneyAI-Agents" 2>&1
```

**判断：**
- ✅ 都已不存在 → 直接进步骤 2
- ⚠️ 还在 → 停下来告诉 huang："应用本体还在，请先双击 `D:\MoneyAI Agent\uninstall.exe` 和 `D:\MoneyAI-Agents\uninstall.exe` 卸载，卸完再继续"

---

## 步骤 2：删除应用数据目录（1.5G）

```bash
ls "C:/Users/汪凤琴/.myagents" 2>&1 | head -5   # 执行前确认存在
rm -rf "C:/Users/汪凤琴/.myagents"
ls "C:/Users/汪凤琴/.myagents" 2>&1              # 执行后应返回 No such file or directory
```

**⚠️ 风险确认**：这个目录里有 5 个工作区 + API Keys + 所有配置。备份已 `diff -rq` 核验在 `D:/阿燚/全量备份-20260614/`，删了不丢东西。

---

## 步骤 3：删除 AppData 缓存（165M）

```bash
ls "C:/Users/汪凤琴/AppData/Local/com.moneyai.agent" 2>&1 | head -5
rm -rf "C:/Users/汪凤琴/AppData/Local/com.moneyai.agent"
ls "C:/Users/汪凤琴/AppData/Local/com.moneyai.agent" 2>&1
```

---

## 步骤 4：删除开始菜单快捷方式（3 个 .lnk）

```bash
ls "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/" | grep -iE "myagent|moneyai"
```

预期看到 3 个：`MyAgents.lnk` / `MoneyAI Agent.lnk` / `MoneyAI-Agents.lnk`

```bash
rm -f "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/MyAgents.lnk"
rm -f "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/MoneyAI Agent.lnk"
rm -f "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/MoneyAI-Agents.lnk"

# 核验
ls "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/" | grep -iE "myagent|moneyai"
```

执行后这条 `ls | grep` 应该没有任何输出。

---

## 步骤 5：清理注册表（5 项）

```bash
reg delete "HKCU\Software\myagents" /f
reg delete "HKCU\Software\moneyai" /f
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MyAgents" /f
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MoneyAI Agent" /f
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MoneyAI-Agents" /f
```

**说明**：`/f` 是强制删除不询问。如果某项已不存在会报错"找不到"，是正常的。

**核验（全部应返回"找不到"或错误）：**
```bash
reg query "HKCU\Software\myagents" 2>&1
reg query "HKCU\Software\moneyai" 2>&1
reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MyAgents" 2>&1
reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MoneyAI Agent" 2>&1
reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\MoneyAI-Agents" 2>&1
```

---

## 步骤 6：如果 D 盘还有应用本体残留

步骤 1 已经处理了，但如果 uninstall.exe 没删干净，再检查一次：

```bash
ls "D:/MoneyAI Agent" 2>&1
ls "D:/MoneyAI-Agents" 2>&1
```

如果还在：
```bash
rm -rf "D:/MoneyAI Agent"
rm -rf "D:/MoneyAI-Agents"
```

---

## 步骤 7：最终核验（把输出贴给 huang）

```bash
echo "=== 数据目录核验（应全部 No such file）==="
ls "C:/Users/汪凤琴/.myagents" 2>&1
ls "C:/Users/汪凤琴/AppData/Local/com.moneyai.agent" 2>&1

echo ""
echo "=== D 盘本体核验（应全部 No such file）==="
ls "D:/MoneyAI Agent" 2>&1
ls "D:/MoneyAI-Agents" 2>&1

echo ""
echo "=== 注册表核验（应全部找不到）==="
reg query "HKCU\Software\myagents" 2>&1
reg query "HKCU\Software\moneyai" 2>&1

echo ""
echo "=== 快捷方式核验（应无输出）==="
ls "C:/Users/汪凤琴/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/" | grep -iE "myagent|moneyai"

echo ""
echo "=== 备份目录核验（必须还在！）==="
ls "D:/阿燚/全量备份-20260614/" 2>&1 | head -10
du -sh "D:/阿燚/全量备份-20260614/" 2>&1
```

---

## 🔴 红线（绝对不许碰）

1. **❌ 不删** `D:/阿燚/全量备份-20260614/` —— huang 的全部 AI 数据备份
2. **❌ 不删** `D:/阿燚/` 下其他子目录（包括之前的 `rules备份-20260608`、`人格-V3版.md` 等）
3. **❌ 不删** `D:/因果循环/`（如果还在 D 盘根目录）
4. **❌ 不动** C 盘其他无关目录：
   - `C:/Users/汪凤琴/.claude/`（Claude Code 全局配置，跟 MyAgents 无关）
   - 其他 AI 应用配置（如 `AppData/Roaming/claude-cli-nodejs`、`AppData/Roaming/autoclaw`、`AppData/Roaming/baoyu-skills` 等，**不要碰**）
5. **❌ 不执行** 任何用 `*` 通配符的 `rm -rf`（比如 `rm -rf C:/Users/*/...`）
6. **❌ 不修改** 注册表 `HKLM`（只清 `HKCU`）
7. **❌ 不动** `D:/MyAgents-Backup/`（这是 huang 更早的备份）

---

## ✅ 完成标志

- 步骤 7 所有核验都返回"不存在"或"找不到"
- `D:/阿燚/全量备份-20260614/` 完好无损
- 把步骤 7 的输出贴给 huang 确认

---

## 📋 预计释放空间

| 项 | 大小 |
|---|---|
| `.myagents/` 数据目录 | ~1.5G |
| `AppData/Local/com.moneyai.agent/` | 165M |
| `D:/MoneyAI Agent/` | 812M（如未卸载）|
| `D:/MoneyAI-Agents/` | 806M（如未卸载）|
| **合计** | **约 3.3G** |

---

## 🆘 卡住时

- 任何 `rm -rf` 报错"拒绝访问" → 可能有进程占用，让 huang 关闭所有 MyAgents 相关进程后重试
- 注册表 `reg delete` 报错 → 可能该项已经被 uninstall.exe 清掉了，跳过
- 任何不确定的情况 → **停下来问 huang**
