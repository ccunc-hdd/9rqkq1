const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, createVNode, withCtx, unref, createBlock, createTextVNode, withDirectives, Fragment, renderList, withModifiers, vShow  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-info-item" };
const _hoisted_12 = { class: "wb-info-value" };
const _hoisted_13 = { class: "wb-body" };
const _hoisted_14 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_15 = { class: "wb-left-list-panel" };
const _hoisted_16 = { class: "wb-left-list-head" };
const _hoisted_17 = { class: "wb-left-list-title" };
const _hoisted_18 = { class: "wb-left-cards" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "wb-left-card-top" };
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "wb-left-card-mid" };
const _hoisted_23 = { class: "wb-left-card-progress" };
const _hoisted_24 = { class: "wb-left-card-meta" };
const _hoisted_25 = { class: "wb-left-card-meta" };
const _hoisted_26 = { class: "wb-left-card-meta" };
const _hoisted_27 = { class: "wb-content" };
const _hoisted_28 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_29 = { class: "wb-panel-head" };
const _hoisted_30 = { class: "wb-panel-actions" };
const _hoisted_31 = { key: 0 };
const _hoisted_32 = { key: 0 };
const _hoisted_33 = { key: 0 };
const _hoisted_34 = { key: 0 };
const _hoisted_35 = { key: 0 };
const _hoisted_36 = { key: 0 };
const _hoisted_37 = { key: 0 };
const _hoisted_38 = { key: 0 };
const _hoisted_39 = { key: 0 };
const _hoisted_40 = { key: 0 };
const _hoisted_41 = { key: 0 };
const _hoisted_42 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_43 = { key: 0 };
const workbenchName = '公寓卫生检查工作台';
const mainTableName = 'lc_dorm_hygiene_plan';
const mainModelId = '372633755430555648';
const leftTableName = "lc_dorm_hygiene_check";
const leftModuleName = "卫生检查记录";
const leftListServiceCode = "api_wb_372633915829129216_list_lc_dorm_hygiene_check";
const leftRelateFieldName = "check_rel";
const leftPageSize = 8;

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
useMetadataStore();
ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_dorm_hygiene_check_score_levelOptions = ref([]);
const lc_dorm_hygiene_check_rectify_statusOptions = ref([]);

const getUploadAction = (tName) => '/lowCode/file/upload/' + tName;
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref('lr_panel');

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
reactive({});
reactive({});
reactive({});
const leftRows = ref([]);
const leftLoading = ref(false);
const leftTotal = ref(0);
const leftPage = ref(1);
const rightRows = ref([]);
ref(false);
const rightTotal = ref(0);
const rightPage = ref(1);
const leftDetailForm = ref({});
const leftDetailSaving = ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
ref(false);
ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_dorm_hygiene_plan", "plan_name", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {

  return null
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return false
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

function isFormReadOnly(tableName) {
  return (formModes[tableName] || 'view') !== 'edit'
}

function startEditForm(tableName) {
  if (!hasPerm(tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  formModes[tableName] = 'edit';
}

async function cancelEditLeftDetail() {
  formModes[leftTableName] = 'view';
  await loadLeftDetail();
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("372633755866763264", "lc_dorm_hygiene_check")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_dorm_hygiene_plan.check_cycle"] = parseTextOptions("周检:周检,月检:月检,专项检查:专项检查");
  fieldOptions["lc_dorm_hygiene_check.score_level"] = parseTextOptions("优秀:优秀,良好:良好,合格:合格,不合格:不合格");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_dorm_hygiene_check_score_levelOptions.value = [{"id":"优秀","label":"优秀","name":"优秀"},{"id":"良好","label":"良好","name":"良好"},{"id":"合格","label":"合格","name":"合格"},{"id":"不合格","label":"不合格","name":"不合格"}];
  lc_dorm_hygiene_check_rectify_statusOptions.value = [{"id":"无需整改","label":"无需整改","name":"无需整改"},{"id":"待整改","label":"待整改","name":"待整改"},{"id":"整改中","label":"整改中","name":"整改中"},{"id":"已整改","label":"已整改","name":"已整改"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_dorm_hygiene_check") {

    {
      const v = form["scene_photo"];
      if (typeof v === 'string' && v) {
        try { form["scene_photo"] = JSON.parse(v); } catch (e) { form["scene_photo"] = []; }
      } else if (!v) {
        form["scene_photo"] = [];
      }
    }
  }
  return form
}

function normalizeSubmitForm(tableName, row) {
  const form = { ...(row || {}) };
    {
    if (Array.isArray(form["scene_photo"])) form["scene_photo"] = JSON.stringify(form["scene_photo"]);
  }
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}



function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  if ((key === leftTableName || key === leftModuleName || key === 'lr_panel')) return 'lr_panel'
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return 'lr_panel'
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

async function loadLeftList() {
  const serviceCode = leftListServiceCode ;
  if (!currentId.value) {
    leftRows.value = [];
    leftTotal.value = 0;
    return
  }
  leftLoading.value = true;
  try {
    const data = await fetchListByService(serviceCode, buildListServiceParams(currentId.value, {}), leftPage.value, leftPageSize);
    leftRows.value = data.rows;
    leftTotal.value = data.total;
    // 当前就在左右列表/单子模块面板时，才自动选中第一条；否则保持分类节点选中
    const leftPanelActive = activeNode.value === 'lr_panel' || activeNode.value === 'single_sub';
    if (!selectedLeftId.value && data.rows.length && leftPanelActive) {
      onLeftRowClick(data.rows[0]);
    }
  } catch (e) {
    console.error(e);
    leftRows.value = [];
    leftTotal.value = 0;
  } finally { leftLoading.value = false; }
}

async function loadRightList() {
  {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
}

async function loadLeftDetail() {
  if (!selectedLeftId.value || !leftTableName) {
    leftDetailForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + leftTableName + '/' + selectedLeftId.value, method: 'get' });
    leftDetailForm.value = (res.code === 200 && res.data) ? normalizeLoadedForm(leftTableName, res.data) : {};
  } catch (e) {
    console.error(e);
    leftDetailForm.value = {};
  }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

async function saveLeftDetail() {
  if (!leftDetailForm.value?.id) return
  if (!hasPerm(leftTableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  leftDetailSaving.value = true;
  try {
    const payload = normalizeSubmitForm(leftTableName, leftDetailForm.value);
    const res = await request({ url: '/lowCode/data/' + leftTableName, method: 'put', data: payload });
    if (res.code === 200) {
      ElMessage.success('保存成功');
      formModes[leftTableName] = 'view';
      await loadLeftList();
      await loadLeftDetail();
    }
  } catch (e) { console.error(e); }
  finally { leftDetailSaving.value = false; }
}

function onLeftRowClick(row) {
  selectedLeftId.value = row?.id;
  formModes[leftTableName] = 'view';
  {
    selectNavNode('lr_panel');
    rightPage.value = 1;
    loadLeftDetail();
  }
}

function leftCardTagClass(v) {
  const s = v == null ? '' : String(v);
  if (/高|urgent|high/i.test(s)) return 'tag-high'
  if (/中|important|medium/i.test(s)) return 'tag-mid'
  if (/低|normal|low/i.test(s)) return 'tag-low'
  return 'tag-default'
}

function leftCardProgress(v) {
  const s = v == null ? '' : String(v);
  if (!s) return ''
  if (/%$/.test(s)) return s
  if (/^\d+(\.\d+)?$/.test(s)) return s + '%'
  return s
}

async function removeLeftRow(row) {
  const id = row?.id;
  if (!id) return
  const tableName = leftTableName ;
  await removeRow(tableName, id, async () => {
    if (String(selectedLeftId.value) === String(id)) {
      selectedLeftId.value = null;
      rightRows.value = [];
      leftDetailForm.value = {};
      singleDetailForm.value = {};
    }
    await loadLeftList();
  });
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + (leftModuleName);
    if (!row && currentId.value) {
      {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = leftRelateFieldName;
      }
    }
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if (!currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    subOf(ctx._subTableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadLeftDetail();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  await loadLeftList();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  // no groups
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  await loadLeftList();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_image_upload = resolveComponent("image-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[21] || (_cache[21] = createElementVNode("span", { class: "wb-info-label" }, "计划编号：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_dorm_hygiene_plan", "plan_no", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[22] || (_cache[22] = createElementVNode("span", { class: "wb-info-label" }, "检查周期：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_dorm_hygiene_plan", "check_cycle", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[23] || (_cache[23] = createElementVNode("span", { class: "wb-info-label" }, "检查范围：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_dorm_hygiene_plan", "check_scope", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[24] || (_cache[24] = createElementVNode("span", { class: "wb-info-label" }, "开始日期：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_dorm_hygiene_plan", "start_date", "date-picker", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("div", _hoisted_17, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[25] || (_cache[25] = createElementVNode("span", null, "卫生检查记录", -1))
                ]),
                (modelPerms['lc_dorm_hygiene_check']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[0] || (_cache[0] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                        createTextVNode(" 添加卫生检查记录 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_dorm_hygiene_check']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_dorm_hygiene_check']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_20, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['check_no'] != null ? row['check_no'] : '')
                      }, toDisplayString((row && row['check_no'] != null ? row['check_no'] : '') || '-'), 9, _hoisted_21)
                    ]),
                    createElementVNode("div", _hoisted_22, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['building_name'] != null ? row['building_name'] : ''))])
                      }, toDisplayString((row && row['building_name'] != null ? row['building_name'] : '')), 3),
                      createElementVNode("span", _hoisted_23, toDisplayString(leftCardProgress((row && row['room_no'] != null ? row['room_no'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_24, toDisplayString((row && row['check_date'] != null ? row['check_date'] : '')), 1),
                    createElementVNode("div", _hoisted_25, toDisplayString((row && row['total_score'] != null ? row['total_score'] : '')), 1),
                    createElementVNode("div", _hoisted_26, toDisplayString((row && row['score_level'] != null ? row['score_level'] : '')), 1)
                  ], 10, _hoisted_19))
                }), 128)),
                (!leftLoading.value && !(leftRows.value || []).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      "image-size": 48,
                      description: "暂无数据"
                    }))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, leftLoading.value]
              ]),
              (leftTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    class: "wb-pager",
                    small: "",
                    layout: "prev, pager, next",
                    total: leftTotal.value,
                    "current-page": leftPage.value,
                    "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_27, [
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_28, [
          _cache[33] || (_cache[33] = createElementVNode("div", { class: "wb-lr-right-head" }, [
            createElementVNode("span", null, "卫生检查记录")
          ], -1)),
          (selectedLeftId.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_29, [
                  _cache[32] || (_cache[32] = createElementVNode("span", null, "卫生检查记录详情", -1)),
                  createElementVNode("div", _hoisted_30, [
                    (modelPerms['lc_dorm_hygiene_check']?.canEdit === 1 && isFormReadOnly('lc_dorm_hygiene_check'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[3] || (_cache[3] = $event => (startEditForm('lc_dorm_hygiene_check')))
                        }, {
                          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_dorm_hygiene_check'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: cancelEditLeftDetail
                          }, {
                            default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_dorm_hygiene_check']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: leftDetailSaving.value,
                                onClick: saveLeftDetail
                              }, {
                                default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                createVNode(_component_el_form, {
                  model: leftDetailForm.value,
                  "label-width": "160px",
                  class: "lc-table-form",
                  disabled: isFormReadOnly('lc_dorm_hygiene_check')
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, null, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "检查编号",
                              prop: "check_no"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_31, toDisplayString(leftDetailForm.value.check_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.check_no,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((leftDetailForm.value.check_no) = $event)),
                                      placeholder: "请输入检查编号"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "楼栋名称",
                              prop: "building_name"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(leftDetailForm.value.building_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.building_name,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((leftDetailForm.value.building_name) = $event)),
                                      placeholder: "请输入楼栋名称"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "房间号",
                              prop: "room_no"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(leftDetailForm.value.room_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.room_no,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((leftDetailForm.value.room_no) = $event)),
                                      placeholder: "请输入房间号"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "检查日期",
                              prop: "check_date"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(leftDetailForm.value.check_date), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.check_date,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((leftDetailForm.value.check_date) = $event)),
                                      type: "date",
                                      "value-format": "YYYY-MM-DD",
                                      placeholder: "选择日期",
                                      style: {"width":"100%"}
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "检查人",
                              prop: "checker"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: leftDetailForm.value.checker,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((leftDetailForm.value.checker) = $event)),
                                  "table-name": "lc_dorm_hygiene_check",
                                  "column-name": "checker",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择检查人",
                                  disabled: isFormReadOnly('lc_dorm_hygiene_check')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "地面卫生",
                              prop: "ground_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_35, toDisplayString(leftDetailForm.value.ground_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.ground_score,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((leftDetailForm.value.ground_score) = $event)),
                                      placeholder: "请输入地面卫生"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "床铺整理",
                              prop: "bed_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_36, toDisplayString(leftDetailForm.value.bed_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.bed_score,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((leftDetailForm.value.bed_score) = $event)),
                                      placeholder: "请输入床铺整理"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "物品摆放",
                              prop: "item_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(leftDetailForm.value.item_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.item_score,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((leftDetailForm.value.item_score) = $event)),
                                      placeholder: "请输入物品摆放"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "门窗阳台",
                              prop: "window_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_38, toDisplayString(leftDetailForm.value.window_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.window_score,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((leftDetailForm.value.window_score) = $event)),
                                      placeholder: "请输入门窗阳台"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "卫生间卫生",
                              prop: "toilet_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(leftDetailForm.value.toilet_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.toilet_score,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((leftDetailForm.value.toilet_score) = $event)),
                                      placeholder: "请输入卫生间卫生"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "总分",
                              prop: "total_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(leftDetailForm.value.total_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.total_score,
                                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((leftDetailForm.value.total_score) = $event)),
                                      placeholder: "请输入总分"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "等级",
                              prop: "score_level"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(getLabel(lc_dorm_hygiene_check_score_levelOptions.value, leftDetailForm.value.score_level)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.score_level,
                                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((leftDetailForm.value.score_level) = $event)),
                                      placeholder: "请选择等级",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_dorm_hygiene_check_score_levelOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "存在问题",
                              prop: "exist_problem"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("div", _hoisted_42, toDisplayString(leftDetailForm.value.exist_problem), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: leftDetailForm.value.exist_problem,
                                      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((leftDetailForm.value.exist_problem) = $event)),
                                      rows: 3,
                                      placeholder: "请输入存在问题"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "现场照片",
                              prop: "scene_photo"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_image_upload, {
                                  modelValue: leftDetailForm.value.scene_photo,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((leftDetailForm.value.scene_photo) = $event)),
                                  action: getUploadAction('lc_dorm_hygiene_check'),
                                  disabled: isFormReadOnly('lc_dorm_hygiene_check')
                                }, null, 8, ["modelValue", "action", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "整改状态",
                              prop: "rectify_status"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_dorm_hygiene_check'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(getLabel(lc_dorm_hygiene_check_rectify_statusOptions.value, leftDetailForm.value.rectify_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: leftDetailForm.value.rectify_status,
                                      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((leftDetailForm.value.rectify_status) = $event)),
                                      placeholder: "请选择整改状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_dorm_hygiene_check_rectify_statusOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "所属计划",
                              prop: "plan_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: leftDetailForm.value.plan_rel,
                                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((leftDetailForm.value.plan_rel) = $event)),
                                  "table-name": "lc_dorm_hygiene_check",
                                  "column-name": "plan_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择所属计划",
                                  disabled: isFormReadOnly('lc_dorm_hygiene_check')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model", "disabled"])
              ], 64))
            : createCommentVNode("", true),
          (!selectedLeftId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "请在左侧选择一条数据",
                "image-size": 72
              }))
            : createCommentVNode("", true)
        ], 512), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c8b2c8d5"]]);

export { Page, Page as default };
