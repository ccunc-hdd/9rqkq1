const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, withDirectives, createElementVNode, normalizeStyle, createVNode, createBlock, withCtx, createTextVNode, vShow, withKeys  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-page lc-work-portal" };
const _hoisted_2 = {
  key: 0,
  class: "lc-tabbar-scroll"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = {
  key: 0,
  class: "lc-grid"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "lc-grid-name" };
const _hoisted_7 = { class: "lc-card" };
const _hoisted_8 = { class: "lc-title" };
const _hoisted_9 = {
  key: 0,
  class: "wp-search-row"
};
const _hoisted_10 = {
  key: 1,
  class: "wp-btn-row"
};
const _hoisted_11 = {
  key: 2,
  class: "wp-card-grid"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "wp-card-item-title" };
const _hoisted_14 = { class: "lc-list-sub" };
const _hoisted_15 = {
  key: 3,
  class: "lc-list"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "lc-list-main" };
const _hoisted_18 = { class: "lc-list-title" };
const _hoisted_19 = { class: "lc-list-sub" };
const _hoisted_20 = {
  key: 0,
  class: "wp-sub-tags"
};
const _hoisted_21 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_22 = {
  key: 4,
  class: "lc-action-bar"
};
const _hoisted_23 = {
  key: 5,
  class: "wp-more"
};
const _hoisted_24 = {
  key: 1,
  class: "lc-muted"
};
const _hoisted_25 = { class: "lc-sheet" };
const _hoisted_26 = { class: "lc-sheet-head" };
const _hoisted_27 = { class: "lc-sheet-body" };
const _hoisted_28 = { class: "lc-action-bar" };
const _hoisted_29 = { class: "lc-sheet" };
const _hoisted_30 = { class: "lc-sheet-head" };
const _hoisted_31 = { class: "lc-sheet-body" };
const _hoisted_32 = { class: "lc-action-bar" };
const keywordFieldName = "plan_name";
const keywordPlaceholder = "搜索计划名称";

// 主模块数据选中行（按阶段记录，单选）

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const router = useRouter();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const activeStage = ref("372633917590736897");
const portalConfig = ref({"portalName":"公寓卫生检查与文明寝室通用工作门户","mainTableName":"lc_dorm_hygiene_plan","mainModelName":"卫生检查计划","mainModelId":"372633755430555648","listFields":[{"columnName":"plan_name","columnComment":"计划名称","componentType":"input","optionType":null,"options":null},{"columnName":"plan_no","columnComment":"计划编号","componentType":"input","optionType":null,"options":null},{"columnName":"check_cycle","columnComment":"检查周期","componentType":"select","optionType":"text","options":"周检:周检,月检:月检,专项检查:专项检查"},{"columnName":"check_scope","columnComment":"检查范围","componentType":"input","optionType":null,"options":null},{"columnName":"start_date","columnComment":"开始日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"end_date","columnComment":"结束日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"owner","columnComment":"负责人","componentType":"relate-user","optionType":null,"options":null},{"columnName":"plan_status","columnComment":"计划状态","componentType":"select","optionType":"text","options":"草稿:草稿,执行中:执行中,已完成:已完成,已关闭:已关闭"}],"queryFields":[{"columnName":"plan_name","columnComment":"计划名称","componentType":"input","optionType":null,"options":null},{"columnName":"plan_no","columnComment":"计划编号","componentType":"input","optionType":null,"options":null},{"columnName":"check_cycle","columnComment":"检查周期","componentType":"select","optionType":"text","options":"周检:周检,月检:月检,专项检查:专项检查"}],"firstSelectField":{"columnName":"check_cycle","columnComment":"检查周期","componentType":"select","optionType":"text","options":"周检:周检,月检:月检,专项检查:专项检查"},"bizStages":[{"id":"372633917590736897","stageName":"执行中计划","mainQueryCondition":"t.plan_status='执行中'","orderNum":1,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","delete","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":"372633916080787456","workbenchRoute":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","workbenches":[{"pageId":"372633916080787456","route":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","name":"公寓卫生检查工作台"}],"serviceCode":"api_wp_372633917590736896_biz_372633917590736897","subModels":[{"id":"372633755866763264","tableName":"lc_dorm_hygiene_check","moduleName":"卫生检查记录","countField":"wp_cnt_372633755866763264","columns":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null},{"columnName":"check_date","columnComment":"检查日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"checker","columnComment":"检查人","componentType":"relate-user","optionType":null,"options":null},{"columnName":"total_score","columnComment":"总分","componentType":"input-number","optionType":null,"options":null},{"columnName":"score_level","columnComment":"等级","componentType":"select","optionType":"text","options":"优秀:优秀,良好:良好,合格:合格,不合格:不合格"},{"columnName":"rectify_status","columnComment":"整改状态","componentType":"select","optionType":"text","options":"无需整改:无需整改,待整改:待整改,整改中:整改中,已整改:已整改"}],"queryFields":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"check_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_hygiene_check"},{"id":"372633756290387968","tableName":"lc_dorm_rectify","moduleName":"整改通知","countField":"wp_cnt_372633756290387968","columns":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null},{"columnName":"notice_target","columnComment":"通知对象","componentType":"select","optionType":"text","options":"寝室长:寝室长,责任班级:责任班级,辅导员:辅导员"},{"columnName":"issue_time","columnComment":"下发时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"review_result","columnComment":"复查结果","componentType":"select","optionType":"text","options":"待复查:待复查,复查通过:复查通过,复查不通过:复查不通过"},{"columnName":"notice_status","columnComment":"通知状态","componentType":"select","optionType":"text","options":"待整改:待整改,已反馈:已反馈,已关闭:已关闭"}],"queryFields":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"rectify_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_rectify"}],"otherModels":[]},{"id":"372633917594931200","stageName":"已完成计划","mainQueryCondition":"t.plan_status='已完成'","orderNum":2,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","delete","export"],"mainListStyle":"table","subLinkType":"0","workbenchPageId":"372633916080787456","workbenchRoute":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","workbenches":[{"pageId":"372633916080787456","route":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","name":"公寓卫生检查工作台"}],"serviceCode":"api_wp_372633917590736896_biz_372633917594931200","subModels":[{"id":"372633755866763264","tableName":"lc_dorm_hygiene_check","moduleName":"卫生检查记录","countField":"wp_cnt_372633755866763264","columns":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null},{"columnName":"check_date","columnComment":"检查日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"checker","columnComment":"检查人","componentType":"relate-user","optionType":null,"options":null},{"columnName":"total_score","columnComment":"总分","componentType":"input-number","optionType":null,"options":null},{"columnName":"score_level","columnComment":"等级","componentType":"select","optionType":"text","options":"优秀:优秀,良好:良好,合格:合格,不合格:不合格"},{"columnName":"rectify_status","columnComment":"整改状态","componentType":"select","optionType":"text","options":"无需整改:无需整改,待整改:待整改,整改中:整改中,已整改:已整改"}],"queryFields":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"check_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_hygiene_check"},{"id":"372633756290387968","tableName":"lc_dorm_rectify","moduleName":"整改通知","countField":"wp_cnt_372633756290387968","columns":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null},{"columnName":"notice_target","columnComment":"通知对象","componentType":"select","optionType":"text","options":"寝室长:寝室长,责任班级:责任班级,辅导员:辅导员"},{"columnName":"issue_time","columnComment":"下发时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"review_result","columnComment":"复查结果","componentType":"select","optionType":"text","options":"待复查:待复查,复查通过:复查通过,复查不通过:复查不通过"},{"columnName":"notice_status","columnComment":"通知状态","componentType":"select","optionType":"text","options":"待整改:待整改,已反馈:已反馈,已关闭:已关闭"}],"queryFields":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"rectify_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_rectify"}],"otherModels":[]},{"id":"372633917599125504","stageName":"全部计划","mainQueryCondition":"1=1","orderNum":3,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","delete","import","export"],"mainListStyle":"table","subLinkType":"0","workbenchPageId":"372633916080787456","workbenchRoute":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","workbenches":[{"pageId":"372633916080787456","route":"/dynamic/lc_dorm_hygiene_plan/workbench_372633915829129216","name":"公寓卫生检查工作台"}],"serviceCode":"api_wp_372633917590736896_biz_372633917599125504","subModels":[{"id":"372633755866763264","tableName":"lc_dorm_hygiene_check","moduleName":"卫生检查记录","countField":"wp_cnt_372633755866763264","columns":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null},{"columnName":"check_date","columnComment":"检查日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"checker","columnComment":"检查人","componentType":"relate-user","optionType":null,"options":null},{"columnName":"total_score","columnComment":"总分","componentType":"input-number","optionType":null,"options":null},{"columnName":"score_level","columnComment":"等级","componentType":"select","optionType":"text","options":"优秀:优秀,良好:良好,合格:合格,不合格:不合格"},{"columnName":"rectify_status","columnComment":"整改状态","componentType":"select","optionType":"text","options":"无需整改:无需整改,待整改:待整改,整改中:整改中,已整改:已整改"}],"queryFields":[{"columnName":"check_no","columnComment":"检查编号","componentType":"input","optionType":null,"options":null},{"columnName":"building_name","columnComment":"楼栋名称","componentType":"input","optionType":null,"options":null},{"columnName":"room_no","columnComment":"房间号","componentType":"input","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"check_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_hygiene_check"},{"id":"372633756290387968","tableName":"lc_dorm_rectify","moduleName":"整改通知","countField":"wp_cnt_372633756290387968","columns":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null},{"columnName":"notice_target","columnComment":"通知对象","componentType":"select","optionType":"text","options":"寝室长:寝室长,责任班级:责任班级,辅导员:辅导员"},{"columnName":"issue_time","columnComment":"下发时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"review_result","columnComment":"复查结果","componentType":"select","optionType":"text","options":"待复查:待复查,复查通过:复查通过,复查不通过:复查不通过"},{"columnName":"notice_status","columnComment":"通知状态","componentType":"select","optionType":"text","options":"待整改:待整改,已反馈:已反馈,已关闭:已关闭"}],"queryFields":[{"columnName":"notice_no","columnComment":"通知编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_info","columnComment":"楼栋房间","componentType":"input","optionType":null,"options":null},{"columnName":"deadline","columnComment":"整改期限","componentType":"date-picker","optionType":null,"options":null}],"linkMode":"relation","relateFieldName":"rectify_rel","fkColumnName":null,"listServiceCode":"api_wp_372633917590736896_sub_lc_dorm_rectify"}],"otherModels":[]}],"servicePrefix":"api_wp_372633917590736896"});
const cardData = reactive({});
const cardLoading = reactive({});
const cardPagination = reactive({});
const cardQuery = reactive({});
const firstSelectOptions = ref([]);
const queryFieldOptions = reactive({});
const pickerColumns = reactive({});
const statsGradients = ["linear-gradient(135deg, #667eea 0%, #764ba2 100%)","linear-gradient(135deg, #f093fb 0%, #f5576c 100%)","linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)","linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"];

// 查询条件：与电脑版一致，最多 2 个
const visibleQueryFields = computed(() => (portalConfig.value.queryFields || []).slice(0, 2));
const selectedRowId = reactive({});

// 抽屉 / 弹层状态
const filterSheetOpen = ref(false);
const exportSheetOpen = ref(false);
const exportStageId = ref('');
const importSheetOpen = ref(false);
const importLoading = ref(false);
const importFiles = ref([]);
const importFile = ref(null);
const importStageId = ref('');
const exportActions = [
  { name: '导出所选', value: 'selected' },
  { name: '导出全部', value: 'all' }
];



/** 主模块按钮配置（与电脑版 mainButtons 取值一致） */
const MAIN_BUTTONS = [{"key":"add","label":"添加","icon":"plus","type":"primary"},{"key":"edit","label":"修改","icon":"edit","type":"success"},{"key":"delete","label":"删除","icon":"delete-o","type":"danger"},{"key":"import","label":"导入","icon":"down","type":"primary"},{"key":"export","label":"导出","icon":"upgrade","type":"warning"}];

function currentStageConfig() {
  return (portalConfig.value.bizStages || []).find(s => String(s.id) === String(activeStage.value))
}
function activeStageObj() {
  return currentStageConfig()
}
function switchStage(id) {
  activeStage.value = id;
}

/* ===== 主模块按钮 ===== */
function hasMainButton(stage, key) {
  const buttons = Array.isArray(stage?.mainButtons) ? stage.mainButtons : [];
  return buttons.includes(key)
}
function hasMainButtons(stage) {
  return mainButtonList(stage).length > 0
}
function mainButtonList(stage) {
  return MAIN_BUTTONS.filter(b => hasMainButton(stage, b.key)).map(b => ({
    key: b.key,
    label: b.label,
    icon: b.icon,
    type: b.type,
    needSelect: b.key === 'edit' || b.key === 'delete'
  }))
}
function handleMainButton(stage, key) {
  if (key === 'add') {
    openMainForm(stage, 'add');
  } else if (key === 'edit') {
    openMainForm(stage, 'edit');
  } else if (key === 'delete') {
    handleMainDelete(stage);
  } else if (key === 'import') {
    openImportSheet(stage);
  }
}

/* ===== 选中行 ===== */
function selectedIdOf(stage) {
  return stage ? (selectedRowId[stage.id] || '') : ''
}
function selectedRowOf(stage) {
  if (!stage) return null
  const id = selectedRowId[stage.id];
  if (id === undefined || id === null || id === '') return null
  return (cardData[stage.id] || []).find(r => String(r.id) === String(id)) || null
}
function isMainRowSelected(stage, row) {
  if (!stage || !row || row.id === undefined || row.id === null) return false
  return String(selectedRowId[stage.id] || '') === String(row.id)
}
function selectMainRow(stage, row) {
  if (!stage) return
  const id = row && row.id !== undefined && row.id !== null ? row.id : '';
  selectedRowId[stage.id] = String(selectedRowId[stage.id] || '') === String(id) ? '' : id;
}

/* ===== 查询状态与数据加载 ===== */
function ensurePagination(stage) {
  if (!cardPagination[stage.id]) {
    cardPagination[stage.id] = { pageNum: 1, pageSize: 10, total: 0, loaded: 0 };
  }
  return cardPagination[stage.id]
}
function ensureCardQuery(stage) {
  if (!cardQuery[stage.id]) {
    cardQuery[stage.id] = {};
    for (const f of visibleQueryFields.value) {
      cardQuery[stage.id][f.columnName] = '';
    }
  }
  return cardQuery[stage.id]
}
(portalConfig.value.bizStages || []).forEach(s => ensureCardQuery(s));

function setQueryField(columnName, value) {
  const stage = currentStageConfig();
  if (!stage) return
  ensureCardQuery(stage);
  cardQuery[stage.id][columnName] = value;
}
function hasMoreOf(stage) {
  if (!stage) return false
  const pg = cardPagination[stage.id];
  if (!pg) return false
  return pg.loaded < pg.total
}
function searchBizCards(stage) {
  const pg = stage ? cardPagination[stage.id] : null;
  if (pg) pg.pageNum = 1;
  loadBizCards(stage, false);
}
function resetBizQuery(stage) {
  if (!stage) return
  const q = ensureCardQuery(stage);
  for (const k of Object.keys(q)) q[k] = '';
  searchBizCards(stage);
}
function openFilterSheet(stage) {
  if (stage) ensureCardQuery(stage);
  filterSheetOpen.value = true;
}
function confirmFilter(stage) {
  filterSheetOpen.value = false;
  searchBizCards(stage);
}
function loadMore(stage) {
  const pg = stage ? cardPagination[stage.id] : null;
  if (!pg) return
  pg.pageNum += 1;
  loadBizCards(stage, true);
}
async function loadBizCards(stage, append) {
  if (!stage) return
  if (stage.showMainQuery === '1') ensureCardQuery(stage);
  cardLoading[stage.id] = true;
  try {
    const pg = ensurePagination(stage);
    const params = stage.showMainPagination === '1' ? { pageNum: pg.pageNum, pageSize: pg.pageSize } : {};
    if (stage.showMainQuery === '1') {
      const q = cardQuery[stage.id] || {};
      Object.keys(q).forEach(k => {
        if (q[k] !== '' && q[k] !== undefined && q[k] !== null) params[k] = q[k];
      });
    }
    const res = await request({ url: '/api/lc/data-service/' + stage.serviceCode, method: 'get', params });
    const normalized = normalizePortalListResult(res);
    if (append) {
      cardData[stage.id] = (cardData[stage.id] || []).concat(normalized.rows);
    } else {
      cardData[stage.id] = normalized.rows;
    }
    pg.loaded = (cardData[stage.id] || []).length;
    pg.total = stage.showMainPagination === '1' ? normalized.total : pg.loaded;
  } catch (e) {
    console.error('加载业务阶段数据失败', e);
    if (!append) cardData[stage.id] = [];
  } finally {
    cardLoading[stage.id] = false;
  }
}

function normalizePortalListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) rows = payload;
  else if (Array.isArray(payload?.rows)) rows = payload.rows;
  else if (Array.isArray(res.rows)) rows = res.rows;
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload) ? rows.length : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

/* ===== 展示辅助 ===== */
function getCardTitleField() {
  const fields = portalConfig.value.listFields || [];
  const sel = portalConfig.value.firstSelectField?.columnName;
  return fields.find(f => f.columnName !== sel) || fields[0] || null
}
function getCardTitle(row) {
  const f = getCardTitleField();
  if (!f || !row) return '—'
  const v = row[f.columnName];
  return v === null || v === undefined || v === '' ? '—' : v
}
function getSubCount(row, sm) {
  if (!row || !sm) return 0
  const field = sm.countField || ('wp_cnt_' + sm.id);
  return Number(row[field] || 0)
}
function calcProgress(row, stage) {
  const subs = stage.subModels || [];
  if (!subs.length) return 0
  let filled = 0;
  for (const sm of subs) {
    if (getSubCount(row, sm) > 0) filled++;
  }
  return Math.round((filled / subs.length) * 100)
}
function parseTextOptions(text) {
  if (!text) return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null) return null
        if (typeof item !== 'object') {
          const id = String(item);
          return { id, label: id, name: id, text: id }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        return { id, label, name: item.name || label, text: label }
      }).filter(Boolean)
    }
  } catch (e) { /* ignore */ }
  return String(text).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label, text: label }
  }).filter(o => o.id !== '' || o.label !== '')
}
function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  const hit = options.find(o => String(o.id ?? o.value) === String(value));
  return hit ? (hit.name || hit.label || value) : value
}
function formatFirstSelect(row) {
  const field = portalConfig.value.firstSelectField;
  if (!field || !row) return '—'
  const raw = row[field.columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  const nameVal = row[field.columnName + 'Name'];
  if (nameVal !== null && nameVal !== undefined && nameVal !== '') return nameVal
  const label = getLabel(firstSelectOptions.value || [], raw);
  return label === null || label === undefined || label === '' ? String(raw) : label
}

/* ===== 选项加载 ===== */
async function loadFirstSelectOptions() {
  const field = portalConfig.value.firstSelectField;
  if (!field?.columnName) {
    firstSelectOptions.value = [];
    return
  }
  const optionType = String(field.optionType || '').trim().toLowerCase();
  if (optionType === 'text') {
    firstSelectOptions.value = parseTextOptions(field.options || '');
    return
  }
  try {
    const tableName = portalConfig.value.mainTableName;
    const data = await metadataStore.getCategoryTree(tableName + '_' + field.columnName, appId.value);
    const ct = field.componentType || '';
    firstSelectOptions.value = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    firstSelectOptions.value = [];
  }
}
async function loadQueryFieldOptions() {
  const tableName = portalConfig.value.mainTableName;
  for (const f of visibleQueryFields.value) {
    if (!f?.columnName) continue
    if (!isPickerField(f)) continue
    const optionType = String(f.optionType || '').trim().toLowerCase();
    if (optionType === 'text') {
      const opts = parseTextOptions(f.options || '');
      queryFieldOptions[f.columnName] = opts;
      pickerColumns[f.columnName] = opts.map(o => ({ text: o.name || o.label, value: o.id }));
      continue
    }
    try {
      const data = await metadataStore.getCategoryTree(tableName + '_' + f.columnName, appId.value);
      const ct = f.componentType || '';
      const opts = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)
        ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
        : (data || []);
      queryFieldOptions[f.columnName] = opts;
      pickerColumns[f.columnName] = opts.map(o => ({ text: o.name || o.label, value: o.id }));
    } catch (e) {
      queryFieldOptions[f.columnName] = [];
      pickerColumns[f.columnName] = [];
    }
  }
}
function isPickerField(f) {
  return ["select","radio","checkbox","checkbox-group","transfer","select-multiple","dept"].includes(f?.componentType || '')
    || f?.componentType === 'cascader' || f?.componentType === 'tree-select'
}

/* ===== 添加 / 修改：跳转主模块表单页 ===== */
function openMainForm(stage, mode) {
  const isEdit = mode === 'edit';
  const id = isEdit ? selectedIdOf(stage) : '';
  if (isEdit && !id) {
    vant.showToast('请先选择一条数据');
    return
  }
  const path = '/dynamic/' + portalConfig.value.mainTableName + '/form';
  router.push(id ? { path, query: { id, mode: 'edit' } } : { path, query: { mode: 'add' } });
}
function handleMainDelete(stage) {
  const id = selectedIdOf(stage);
  if (!id) {
    vant.showToast('请先选择一条数据');
    return
  }
  vant.showConfirmDialog({ title: '提示', message: '是否确认删除选中的数据项？' })
    .then(() => request({ url: '/lowCode/data/' + portalConfig.value.mainTableName + '/' + id, method: 'delete' }))
    .then(() => {
      vant.showToast('删除成功');
      if (stage) selectedRowId[stage.id] = '';
      searchBizCards(stage);
    })
    .catch(() => {});
}

/* ===== 导入 / 导出 ===== */
function buildMainDataUrl(subPath, query) {
  const params = new URLSearchParams();
  Object.entries(query || {}).forEach(([key, val]) => {
    if (key === 'pageNum' || key === 'pageSize') return
    if (val !== undefined && val !== null && val !== '') params.set(key, val);
  });
  const qs = params.toString();
  const path = '/lowCode/data/' + portalConfig.value.mainTableName + subPath + (qs ? '?' + qs : '');
  return typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path
}
function openExportSheet(stage) {
  exportStageId.value = stage ? stage.id : '';
  exportSheetOpen.value = true;
}
function onExportSelect(action) {
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(exportStageId.value));
  if (!stage) return
  const query = Object.assign({}, cardQuery[stage.id] || {});
  if (action.value === 'selected') {
    const id = selectedIdOf(stage);
    if (!id) {
      vant.showToast('请先选择要导出的数据');
      return
    }
    query.ids = id;
  }
  window.open(buildMainDataUrl('/export', query), '_blank');
}
function openImportSheet(stage) {
  importStageId.value = stage ? stage.id : '';
  importFile.value = null;
  importFiles.value = [];
  importSheetOpen.value = true;
}
function downloadMainTemplate() {
  window.open(buildMainDataUrl('/importTemplate'), '_blank');
}
function onImportFileRead(file) {
  importFile.value = file?.file || null;
}
async function handleMainImportSubmit() {
  if (!importFile.value) {
    vant.showToast('请选择文件');
    return
  }
  importLoading.value = true;
  try {
    const formData = new FormData();
    formData.append('file', importFile.value);
    const res = await request({
      url: '/lowCode/data/' + portalConfig.value.mainTableName + '/import',
      method: 'post',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    if (res.code === 200) {
      vant.showToast('导入成功');
      importSheetOpen.value = false;
      const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(importStageId.value));
      if (stage) searchBizCards(stage);
    } else {
      vant.showToast(res.msg || '导入失败');
    }
  } catch (e) {
    vant.showToast('导入失败');
  } finally {
    importLoading.value = false;
  }
}

/* ===== 关联模块 / 子模块 / 工作台 ===== */
function openModuleListPage(m) {
  if (!m?.tableName) return
  router.push('/dynamic/' + m.tableName + '/list');
}
function openWorkbench(stage, row) {
  if (!row?.id) return
  if (!stage?.workbenchRoute) {
    vant.showToast('请先为该业务阶段配置工作台页面');
    return
  }
  router.push({ path: stage.workbenchRoute, query: { id: row.id } });
}
function openSubModule(stage, subModel, row) {
  if (!subModel || !row?.id) return
  if (!stage?.workbenchRoute) {
    vant.showToast('请先为该业务阶段配置工作台页面');
    return
  }
  const node = subModel.tableName || subModel.moduleName;
  if (!node) {
    vant.showToast('子模块信息不完整，无法打开工作台页签');
    return
  }
  const query = { id: row.id, node };
  if (String(stage.subLinkType) === '1') query.only = '1';
  router.push({ path: stage.workbenchRoute, query });
}

watch(activeStage, (val) => {
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(val));
  if (stage) loadBizCards(stage, false);
});

onMounted(async () => {
  await Promise.all([loadFirstSelectOptions(), loadQueryFieldOptions()]);
  const stage = currentStageConfig();
  if (stage) loadBizCards(stage, false);
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_progress = resolveComponent("van-progress");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_action_sheet = resolveComponent("van-action-sheet");
  const _component_van_uploader = resolveComponent("van-uploader");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    ((portalConfig.value.bizStages || []).length)
      ? (openBlock(), createElementBlock("div", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: normalizeClass(['lc-tab', { 'is-active': String(activeStage.value) === String(s.id) }]),
              onClick: $event => (switchStage(s.id))
            }, toDisplayString(s.stageName), 11, _hoisted_3))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        key: 'biz-' + s.id
      }, [
        ((s.otherModels || []).length)
          ? (openBlock(), createElementBlock("div", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList((s.otherModels || []), (m, idx) => {
                return (openBlock(), createElementBlock("div", {
                  key: m.id,
                  class: "lc-grid-item",
                  onClick: $event => (openModuleListPage(m))
                }, [
                  createElementVNode("div", {
                    class: "lc-grid-icon",
                    style: normalizeStyle({ background: statsGradients[idx % statsGradients.length] })
                  }, [
                    createVNode(_component_van_icon, {
                      name: "apps-o",
                      color: "#fff",
                      size: "18"
                    })
                  ], 4),
                  createElementVNode("div", _hoisted_6, toDisplayString(m.moduleName), 1)
                ], 8, _hoisted_5))
              }), 128))
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("div", _hoisted_8, [
            createVNode(_component_van_icon, {
              name: "orders-o",
              color: "#3b82f6"
            }),
            _cache[13] || (_cache[13] = createElementVNode("span", null, "卫生检查计划列表", -1))
          ]),
          (s.showMainQuery === '1' && visibleQueryFields.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_9, [
                (openBlock(), createBlock(_component_van_search, {
                      key: 0,
                      modelValue: cardQuery[s.id][keywordFieldName],
                      "onUpdate:modelValue": $event => ((cardQuery[s.id][keywordFieldName]) = $event),
                      placeholder: keywordPlaceholder,
                      shape: "round",
                      onSearch: $event => (searchBizCards(s)),
                      onClear: $event => (searchBizCards(s))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onSearch", "onClear"]))
                  ,
                createVNode(_component_van_button, {
                  size: "small",
                  icon: "filter-o",
                  class: "wp-filter-btn",
                  onClick: $event => (openFilterSheet(s))
                }, {
                  default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                    createTextVNode("筛选", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : createCommentVNode("", true),
          (hasMainButtons(s))
            ? (openBlock(), createElementBlock("div", _hoisted_10, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(mainButtonList(s), (btn) => {
                  return (openBlock(), createElementBlock(Fragment, {
                    key: btn.key
                  }, [
                    (btn.key === 'export')
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "small",
                          plain: "",
                          type: "warning",
                          icon: "upgrade",
                          onClick: $event => (openExportSheet(s))
                        }, {
                          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "small",
                          plain: "",
                          type: btn.type,
                          icon: btn.icon,
                          disabled: btn.needSelect && !selectedIdOf(s),
                          onClick: $event => (handleMainButton(s, btn.key))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(btn.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["type", "icon", "disabled", "onClick"]))
                  ], 64))
                }), 128))
              ]))
            : createCommentVNode("", true),
          (s.mainListStyle !== 'table' && s.mainCardColumns === '2')
            ? (openBlock(), createElementBlock("div", _hoisted_11, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cardData[s.id] || [], (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(['wp-card-item', { 'is-selected': isMainRowSelected(s, row) }]),
                    onClick: $event => (selectMainRow(s, row))
                  }, [
                    createElementVNode("div", _hoisted_13, toDisplayString(getCardTitle(row)), 1),
                    createElementVNode("div", _hoisted_14, toDisplayString(formatFirstSelect(row)), 1)
                  ], 10, _hoisted_12))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cardData[s.id] || [], (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(['lc-list-item', { 'is-selected': isMainRowSelected(s, row) }]),
                    onClick: $event => (selectMainRow(s, row))
                  }, [
                    createElementVNode("div", _hoisted_17, [
                      createElementVNode("div", _hoisted_18, toDisplayString(getCardTitle(row)), 1),
                      createElementVNode("div", _hoisted_19, toDisplayString(formatFirstSelect(row)), 1),
                      ((s.subModels || []).length)
                        ? (openBlock(), createElementBlock("div", _hoisted_20, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(s.subModels, (sm) => {
                              return (openBlock(), createElementBlock("span", {
                                key: sm.id,
                                class: "lc-tag"
                              }, toDisplayString(sm.moduleName) + " " + toDisplayString(getSubCount(row, sm)), 1))
                            }), 128))
                          ]))
                        : createCommentVNode("", true),
                      ((s.subModels || []).length)
                        ? (openBlock(), createBlock(_component_van_progress, {
                            key: 1,
                            percentage: calcProgress(row, s),
                            "show-pivot": false,
                            "stroke-width": "6",
                            style: {"margin-top":"6px"}
                          }, null, 8, ["percentage"]))
                        : createCommentVNode("", true)
                    ]),
                    createVNode(_component_van_icon, {
                      name: "arrow",
                      class: "lc-list-arrow"
                    })
                  ], 10, _hoisted_16))
                }), 128)),
                (!(cardData[s.id] || []).length && !cardLoading[s.id])
                  ? (openBlock(), createElementBlock("div", _hoisted_21, "暂无数据"))
                  : createCommentVNode("", true)
              ])),
          (selectedRowOf(s) && ((s.subModels || []).length || s.workbenchRoute))
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (s.workbenchRoute)
                  ? (openBlock(), createBlock(_component_van_button, {
                      key: 0,
                      size: "small",
                      type: "primary",
                      icon: "apps-o",
                      onClick: $event => (openWorkbench(s, selectedRowOf(s)))
                    }, {
                      default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                        createTextVNode("工作台", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"]))
                  : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList((s.subModels || []), (sm) => {
                  return (openBlock(), createBlock(_component_van_button, {
                    key: sm.id,
                    size: "small",
                    plain: "",
                    type: "primary",
                    onClick: $event => (openSubModule(s, sm, selectedRowOf(s)))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(sm.moduleName), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]))
                }), 128))
              ]))
            : createCommentVNode("", true),
          (s.showMainPagination === '1')
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (hasMoreOf(s))
                  ? (openBlock(), createBlock(_component_van_button, {
                      key: 0,
                      size: "small",
                      plain: "",
                      type: "primary",
                      loading: !!cardLoading[s.id],
                      onClick: $event => (loadMore(s))
                    }, {
                      default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                        createTextVNode("加载更多", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading", "onClick"]))
                  : ((cardData[s.id] || []).length)
                    ? (openBlock(), createElementBlock("div", _hoisted_24, "已加载全部"))
                    : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true)
        ])
      ])), [
        [vShow, String(activeStage.value) === String(s.id)]
      ])
    }), 128)),
    createVNode(_component_van_popup, {
      show: filterSheetOpen.value,
      "onUpdate:show": _cache[7] || (_cache[7] = $event => ((filterSheetOpen).value = $event)),
      position: "bottom",
      round: "",
      style: { maxHeight: '80%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[18] || (_cache[18] = createElementVNode("span", null, "筛选条件", -1)),
            createVNode(_component_van_icon, {
              name: "cross",
              onClick: _cache[0] || (_cache[0] = $event => (filterSheetOpen.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_27, [
            createVNode(_component_van_cell_group, { inset: "" }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "model-value": cardQuery[activeStage.value] ? cardQuery[activeStage.value].plan_name : '',
                  label: "计划名称",
                  placeholder: "请输入计划名称",
                  clearable: "",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = (val) => setQueryField('plan_name', val)),
                  onKeyup: _cache[2] || (_cache[2] = withKeys($event => (confirmFilter(activeStageObj())), ["enter"]))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_field, {
                  "model-value": cardQuery[activeStage.value] ? cardQuery[activeStage.value].plan_no : '',
                  label: "计划编号",
                  placeholder: "请输入计划编号",
                  clearable: "",
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = (val) => setQueryField('plan_no', val)),
                  onKeyup: _cache[4] || (_cache[4] = withKeys($event => (confirmFilter(activeStageObj())), ["enter"]))
                }, null, 8, ["model-value"])
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_28, [
            createVNode(_component_van_button, {
              size: "small",
              onClick: _cache[5] || (_cache[5] = $event => (resetBizQuery(activeStageObj())))
            }, {
              default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              size: "small",
              type: "primary",
              onClick: _cache[6] || (_cache[6] = $event => (confirmFilter(activeStageObj())))
            }, {
              default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_action_sheet, {
      show: exportSheetOpen.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((exportSheetOpen).value = $event)),
      actions: exportActions,
      "cancel-text": "取消",
      "close-on-click-action": "",
      onSelect: onExportSelect
    }, null, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: importSheetOpen.value,
      "onUpdate:show": _cache[12] || (_cache[12] = $event => ((importSheetOpen).value = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            _cache[21] || (_cache[21] = createElementVNode("span", null, "数据导入", -1)),
            createVNode(_component_van_icon, {
              name: "cross",
              onClick: _cache[9] || (_cache[9] = $event => (importSheetOpen.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_31, [
            _cache[24] || (_cache[24] = createElementVNode("div", { class: "wp-import-tip lc-muted" }, "先下载模板，按模板整理数据后上传 .xlsx / .xls / .csv 文件。", -1)),
            createVNode(_component_van_button, {
              size: "small",
              plain: "",
              type: "primary",
              icon: "down",
              block: "",
              onClick: downloadMainTemplate
            }, {
              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                createTextVNode("下载模板", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_uploader, {
              modelValue: importFiles.value,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((importFiles).value = $event)),
              "max-count": 1,
              accept: ".xlsx,.xls,.csv",
              "after-read": onImportFileRead,
              style: {"margin-top":"10px"}
            }, {
              default: withCtx(() => [
                createVNode(_component_van_button, {
                  size: "small",
                  icon: "plus",
                  plain: "",
                  block: ""
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("选择文件", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_32, [
            createVNode(_component_van_button, {
              size: "small",
              onClick: _cache[11] || (_cache[11] = $event => (importSheetOpen.value = false))
            }, {
              default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                createTextVNode("取消", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              size: "small",
              type: "primary",
              loading: importLoading.value,
              onClick: handleMainImportSubmit
            }, {
              default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                createTextVNode("确认导入", -1)
              ]))]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-07e47ed4"]]);

export { Page, Page as default };
