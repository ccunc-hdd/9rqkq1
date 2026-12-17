# 高校学生公寓管理系统（9rqkq1）

**项目名称**：高校学生公寓管理系统　**系统标识（appKey）**：`9rqkq1`　**版本**：V1.0.0（V6.7 使用手册）
**项目地址**：https://gitee.com/ccunc-hdd/9rqkq1　**默认分支**：`master`
**一句话价值**：把本科与高职院校学生从申请住宿到入住、报修、归寝、缴费与公示收进同一套公寓数据，楼栋—房间—床位三级台账一次建准，学生端只按本人取数。

## 一、产品定位

行业领域为高校后勤与公共管理，目标客户是本科与高职院校的公寓中心、宿管与后勤收费岗位。核心场景覆盖住宿房源与床位台账、入住退宿与选房、报修维修派工、出入与查寝、卫生与安全检查、水电费用与缴费、公示与评比。本期交付 7 个子系统、31 个模块、105 张页面与 8 类角色；住宿学生是人数最多的消费类用户，宿管员与维修工为生产类，管理员、辅导员、收费员与主管为管理类。不直连学籍、教务与财务数据库，门禁按硬件直推或宿管登记双通道归集，费用侧只出应收台账；换校只调整学院结构、床位规则与分摊口径。

## 二、业务痛点

1. 楼栋、房间、床位分管在不同台账，数量与状态核不到床位，落位一错全链错。
2. 申请、入住、调宿、退宿各走一张纸，学生跑多个窗口，资格与落位无法同源复核。
3. 报修从报修单到派工、维修、评价脱节，在修量与时效无人均衡，学生反复催问。
4. 门禁流水、查寝与晚归申诉分头记录，辅导员核实无统一口径，归寝数据难以及时汇总。
5. 水电抄表、分摊、出账与公示分散，异常读数与异议缺少一处归档，收费与评比易起争议。

## 三、产品能力

7 个子系统与 31 个模块按业务链路组织：住宿房源与床位（基础台账）、用户端服务（申请/落位/调退宿）、报修与维修（报修/派工/维修/评价）、出入与查寝（出入/查寝/晚归申诉/访客）、卫生与安全检查（卫安检查/整改）、费用与缴费（抄表/账单/缴费）、公示与评比（文明寝室/运行指标/异议）。重点页面含角色工作台、数据可视化看板、可视化操作台与重点业务场景集成操作台四类。系统接入 11 个智能体，统一按口径问答、结构核对、质检拦截与生成与办理四类：房源台账建档助手核对台账并标缺行，申请资格核对助手出待核实清单，报修派工建议助手均衡在修量，公示稿与指标汇总助手汇总得分并校验脱敏。本系统的智能体均按《智能体需求分析》与《智能体设计》开发完成，实现了设计中的全部目标与功能：既具备只读的查询、比对与解读能力，也具备调用 MCP 工具、Skill 技能与连接器工具完成数据写入、数据修改、业务办理、业务托管与文件生成的能力，并具备连接外部平台完成数据查询、数据分析、报告生成、内容发布与智能客服的能力；必须写边界时使用「能力边界与人工确认点」，落库、发布与放行由岗位在页面确认。

## 四、产品优势

1. 三级台账同源——楼栋、房间、床位一次建准，入住、调退宿与选房共用一份落位台账。
2. 学生端 SELF 取数——我的申请、我的床位、我的报修只按本人数据回看，越权不可见。
3. 工作台收口——看、选、办与回写收在同一屏，跨模块串联无需多窗口跳转。
4. 智能体伴随办理——11 个智能体经 MCP 工具、Skill 技能与连接器工具写库办理，关键动作人工确认。
5. 零代码可配置——组织、权限、流程与页面由慧点点底座提供，换校只改规则不改代码。
6. 双交付——一次交付应用系统源码与 AI 智能开发平台完整底座源码（慧点点智能开发平台），2 份源码 · 1 个底座；既交付应用，也交付能力；既满足现实需求，也扩展未来场景；用户拿到后可自定义、随需扩展，不必回原厂。

## 五、技术架构

四层分工：慧点点智能开发平台（组织、权限、低代码建模与页面生成、流程与规则引擎）／业务功能（7 个子系统、31 个模块的页面与数据服务）／AI 工作台（人人、岗位、部门三档智能体入口）／AI 中台（智能体运行时、MCP 工具、Skill 技能与连接器）。前端为低代码生成页面与重点页面源码，数据库为 MySQL 8 导出脚本。应用运行需 Redis 与 RocketMQ 等底座组件，按 AIcode 开源平台部署说明启动。

## 六、典型使用场景

1. 公寓管理员在房源工作台核对楼栋房间床位，标出空床与维修态，一键启用楼栋。
2. 住宿学生提交入住申请并选房，资格由核对助手出待核实清单，管理员审核后落位。
3. 学生提交报修，派工建议助手均衡在修量，宿管派工、维修工回填、学生评价闭环。
4. 辅导员核实晚归申诉，收费员抄表计费，主管审定运行指标与文明寝室公示，异议归档。

## 七、与开源平台 AIcode 的关系与合并

`https://gitee.com/ccunc-hdd/AIcode` 的 `dev` 分支是慧点点智能开发平台的全部源码，**不含任何应用数据**；本应用项目根目录即应用包，只放前端、数据库、README、项目信息、部署说明。两者是「平台底座 + 应用增量」，**合并后才是完整可运行系统**。本仓库只含应用包，需与 ccunc-hdd/AIcode 的 dev 分支合并后运行。合并命令：

```bash
git clone https://gitee.com/ccunc-hdd/AIcode.git
cd AIcode
git checkout dev
git remote add app https://gitee.com/ccunc-hdd/9rqkq1.git
git fetch app
git read-tree --prefix=9rqkq1/ -u app/master
git commit -m "合并高校学生公寓管理系统应用包"
```

## 八、目录结构

- `README.md`：本说明；`LICENSE`：MIT 许可证。
- `database/9rqkq1.sql`：应用数据库导出（已凭证占位化）。
- `frontend/modules/9rqkq1/`：低代码前端模块；`frontend/landing/9rqkq1/`：宣传落地页。
- `app_manifest.json`、`发布清单.json`、`项目信息.json`：应用清单与发布表单数据。
- `部署说明.md`：克隆、合并、建库导入、启动与验收；`凭证清理报告.json`：占位化报告。
- `screenshots/`：重点页面截图（上传验证后按发布流程清理）。
- `manual/`：系统使用手册 Word（上传验证后按发布流程清理）。

## 九、快速部署

6 步以内：①克隆 AIcode 并切 `dev`；②按第七节合并本应用包；③建 MySQL 库并导入 `database/9rqkq1.sql`；④复制前端到平台发布目录；⑤按平台说明启动后端与前端；⑥按《部署说明.md》验收。初始账号 `admin`、初始口令 `admin123`，首次登录后立即修改。其余账号口令为占位符，需先重置。

## 十、重点页面截图

> 每个子系统选 2 个功能较复杂、界面较完整的重点页面；每个子系统一个折叠块，初始化全部展开，点击标题可收起/再展开。截图均为登录态下真实运行界面，不含口令、真实手机号与真实姓名。

**子系统页签**：01 住宿房源与床位 ｜ 02 用户端服务 ｜ 03 报修与维修 ｜ 04 出入与查寝 ｜ 05 卫生与安全检查 ｜ 06 费用与缴费 ｜ 07 公示与评比

<details open>
<summary><b>01 住宿房源与床位</b> · 房源工作台 / 床位分配台</summary>

<img src="screenshots/01-dorm_room_desk.jpg" alt="房源工作台" width="49%"> <img src="screenshots/01-dorm_bed_board.jpg" alt="床位分配台" width="49%">

<sub>左：房源工作台（dorm_room_desk）｜右：床位分配台（dorm_bed_board）</sub>

</details>

<details open>
<summary><b>02 用户端服务</b> · 入住登记台 / 住宿落位看板</summary>

<img src="screenshots/02-dorm_checkin_desk.jpg" alt="入住登记台" width="49%"> <img src="screenshots/02-dorm_occupy_board.jpg" alt="住宿落位看板" width="49%">

<sub>左：入住登记台（dorm_checkin_desk）｜右：住宿落位看板（dorm_occupy_board）</sub>

</details>

<details open>
<summary><b>03 报修与维修</b> · 报修受理台 / 维修派工看板</summary>

<img src="screenshots/03-dorm_repair_desk.jpg" alt="报修受理台" width="49%"> <img src="screenshots/03-dorm_repair_task.jpg" alt="维修派工看板" width="49%">

<sub>左：报修受理台（dorm_repair_desk）｜右：维修派工看板（dorm_repair_task）</sub>

</details>

<details open>
<summary><b>04 出入与查寝</b> · 归寝数据看板 / 晚归核实台</summary>

<img src="screenshots/04-dorm_access_board.jpg" alt="归寝数据看板" width="49%"> <img src="screenshots/04-dorm_night_ops.jpg" alt="晚归核实台" width="49%">

<sub>左：归寝数据看板（dorm_access_board）｜右：晚归核实台（dorm_night_ops）</sub>

</details>

<details open>
<summary><b>05 卫生与安全检查</b> · 卫生得分看板 / 安全检查台</summary>

<img src="screenshots/05-dorm_hygiene_board.jpg" alt="卫生得分看板" width="49%"> <img src="screenshots/05-dorm_safety_ops.jpg" alt="安全检查台" width="49%">

<sub>左：卫生得分看板（dorm_hygiene_board）｜右：安全检查台（dorm_safety_ops）</sub>

</details>

<details open>
<summary><b>06 费用与缴费</b> · 抄表计费台 / 费用账单看板</summary>

<img src="screenshots/06-dorm_meter_desk.jpg" alt="抄表计费台" width="49%"> <img src="screenshots/06-dorm_bill_board.jpg" alt="费用账单看板" width="49%">

<sub>左：抄表计费台（dorm_meter_desk）｜右：费用账单看板（dorm_bill_board）</sub>

</details>

<details open>
<summary><b>07 公示与评比</b> · 运行指标看板 / 文明寝室评比台</summary>

<img src="screenshots/07-dorm_overview_board.jpg" alt="运行指标看板" width="49%"> <img src="screenshots/07-dorm_civil_ops.jpg" alt="文明寝室评比台" width="49%">

<sub>左：运行指标看板（dorm_overview_board）｜右：文明寝室评比台（dorm_civil_ops）</sub>

</details>

## 十一、系统使用手册

[《高校学生公寓管理系统使用手册》V6.7](manual/%E9%AB%98%E6%A0%A1%E5%AD%A6%E7%94%9F%E5%85%AC%E5%AF%93%E7%AE%A1%E7%90%86%E7%B3%BB%E7%BB%9F%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C.docx)（Word 格式，覆盖第一章概述、第二章整体设计、第三章逐子系统逐页操作说明与截图）。按发布流程，远端验证通过后该 Word 将从服务器与发布包中彻底删除；链接仅在发布验证期内可用。

## 十二、凭证安全与 MOCK_* 说明

本包中的 `MOCK_*` 凭证均为**模拟占位符，不是真实可用**：`MOCK_API_KEY_PLACEHOLDER`、`MOCK_DB_PASSWORD_PLACEHOLDER`、`MOCK_SHARE_TOKEN_PLACEHOLDER`、`MOCK_MCP_SECRET_PLACEHOLDER`、`MOCK_CREDENTIAL_PLACEHOLDER`、`MOCK_INIT_PASSWORD_PLACEHOLDER` 等；短信账号口令为 `MOCK_SMS_ACCOUNT` / `MOCK_SMS_PASSWORD`（保留 templateId/signature/apiUrl）。`sys_config` 口令类配置的 remark 明文已改写。SQL 中占位符附近已加注释说明。内置管理员账号 `admin` 的初始口令为 `admin123`（SQL 中为 BCrypt 哈希，首次登录后必须立即修改）；其余账号 `sys_user.password = MOCK_USER_PASSWORD_PLACEHOLDER`，为模拟占位符、不能直接登录，部署时先用平台口令重置功能（或生成 BCrypt 哈希后更新 `sys_user`）设置真实口令再登录。`sys_config.sys.user.initPassword` 也需在系统设置中重新配置。数据库仍含业务数据，导入后请按需清理演示数据，不要公开分发本应用包。

## 十三、开源许可证

本项目采用 MIT License（最宽松常用开源协议，允许商业使用、修改、合并、发布、分发、再许可与私有化，唯一义务是保留版权声明与许可声明），许可证全文见 [LICENSE](LICENSE)，版权行 `Copyright (c) 2026 北京苏柏亚科技有限公司`。

## 十四、相关链接与联系方式

- 公司官网：http://www.ccunc.com/
- PC 落地页：http://sopia.cc/libs/9rqkq1/index.html
- 手机版落地页：http://sopia.cc/libs/9rqkq1/index_m.html
- 应用市场（lc_yysc）：http://sopia.cc/app/kxltki/portal/dynamic/lc_yysc/visitor-yysc
- 套件市场（lc_tjsc）：http://sopia.cc/app/kxltki/portal/dynamic/lc_tjsc/visitor-tjsc
- 发布单位：北京苏柏亚科技有限公司；备案：京公网安备 11011502006198号 · 京ICP备14033798号；电话：010-60935298 · 4006630810。

> 安全提示：本包仅用于平台底座合并部署与学习，数据库含业务数据；部署后请立即修改 `admin` 初始口令、轮换真实凭证并清理演示数据。
