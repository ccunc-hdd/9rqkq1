const { computed, ref, reactive, toRefs, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createVNode, withCtx, createBlock, createElementVNode, Fragment, renderList, normalizeStyle, normalizeClass, withModifiers, createCommentVNode, toDisplayString, resolveDynamicComponent, withDirectives, unref, withKeys, createTextVNode, vShow  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "app-container",
  style: {"padding":"20px"}
};
const _hoisted_2 = { class: "head-container" };
const _hoisted_3 = { class: "head-container" };
const _hoisted_4 = { class: "category-cards" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "node-title" };
const _hoisted_8 = {
  class: "display-mode-list timeline-list",
  style: {"padding":"20px 0"}
};
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { style: {"flex":"1","min-width":"0"} };
const _hoisted_11 = {
  class: "display-text",
  style: {"flex":"1","min-width":"0","overflow":"hidden"}
};
const _hoisted_12 = {
  class: "display-title",
  style: {"font-size":"15px","font-weight":"600","color":"#303133","overflow":"hidden","text-overflow":"ellipsis","white-space":"nowrap"}
};
const _hoisted_13 = {
  class: "display-content",
  style: {"font-size":"13px","color":"#909399","margin-top":"4px","overflow":"hidden","text-overflow":"ellipsis","display":"-webkit-box","-webkit-line-clamp":"2","-webkit-box-orient":"vertical"}
};
const _hoisted_14 = {
  class: "gallery-viewer",
  style: {"text-align":"center"}
};
const _hoisted_15 = {
  key: 1,
  class: "gallery-thumbs",
  style: {"display":"flex","gap":"8px","justify-content":"center","margin-top":"12px","flex-wrap":"wrap"}
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { style: {"color":"#909399","font-size":"12px"} };
const _hoisted_18 = { class: "import-area" };
const _hoisted_19 = {
  class: "preview-container",
  style: {"height":"85vh"}
};
const _hoisted_20 = ["src"];

// === 表单对话框 ===

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


useMetadataStore();
useRouter();


const getToken = () => { const m = document.cookie.match(/Admin-Token=([^;]+)/); return m ? decodeURIComponent(m[1]) : ((window.__HC_STORES__ && window.__HC_STORES__.user && window.__HC_STORES__.user.token) || ''); };
const uploadHeaders = computed(() => { const h = { Authorization: 'Bearer ' + getToken(), Accept: 'application/json' }; const appId = sessionStorage.getItem('App-Id'); if (appId) h['X-App-Id'] = appId; return h; });
// === 基础状态 ===
const loading = ref(true);
const showSearch = ref(true);
const searchExpanded = ref(false);
const showTree = ref(true);
const ids = ref([]);
ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const dataList = ref([]);
const filterText = ref('');
const treeData = ref([]);
const formOpen = ref(false);
const formId = ref(null);
const formMode = ref('add');
const formTitle = ref('');

// === 导入状态 ===
const importDialogVisible = ref(false);
const importLoading = ref(false);
const uploadRef = ref(null);
const importFile = ref(null);

// === 批量操作 ===
const showBatchDialog = ref(false);
const batchSubmitting = ref(false);
const batchForm = reactive({ field: 'access_type', scope: 'selected', value: '' });

// === 预览 ===
const previewOpen = ref(false);
const previewSrc = ref("");
const previewTitle = ref("");

// === 图集预览 ===
const galleryVisible = ref(false);
const galleryImages = ref([]);
const galleryIndex = ref(0);


const modelId = ref('372633708089446400');
const tableName = ref('lc_dorm_access');
ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限加载完成后再显示按钮
const modelPerm = reactive({ canList: 0, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 });
const loadModelPermission = async () => {
  try {
    const res = await request({ url: '/lowCode/modelRole/currentUserInfo/' + modelId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (res.data[key] !== undefined && res.data[key] !== null) {
          modelPerm[key] = Number(res.data[key]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList == null) {
        modelPerm.canList = Number(res.data.canView) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  }
};

// === 查询参数 ===
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    record_no: undefined,
    student_name: undefined,
    building_name: undefined,
    access_type: undefined,
    access_time: undefined,
    sleep_status: undefined,


  }
});
const { queryParams } = toRefs(data);

const access_typeOptions = ref([]);
const identify_typeOptions = ref([]);
const sleep_statusOptions = ref([]);

// === 高级查询 ===
const showAdvancedQuery = ref(false);
const advancedParams = reactive({
    record_no: undefined,
    student_name: undefined,
    building_name: undefined,
    access_type: undefined,
    access_time: undefined,
    sleep_status: undefined,

});
const applyAdvancedSearch = () => {
  queryParams.value.record_no = advancedParams.record_no || undefined;
  queryParams.value.student_name = advancedParams.student_name || undefined;
  queryParams.value.building_name = advancedParams.building_name || undefined;
  queryParams.value.access_type = advancedParams.access_type || undefined;
  queryParams.value.access_time = advancedParams.access_time || undefined;
  queryParams.value.sleep_status = advancedParams.sleep_status || undefined;

};
const handleAdvancedQuery = () => {
  applyAdvancedSearch();
  showAdvancedQuery.value = false;
  queryParams.value.pageNum = 1;
  getList();
};
const handleAdvancedReset = () => {
  advancedParams.record_no = undefined;
  advancedParams.student_name = undefined;
  advancedParams.building_name = undefined;
  advancedParams.access_type = undefined;
  advancedParams.access_time = undefined;
  advancedParams.sleep_status = undefined;

};

// === 文字渲染（统一规则） ===
function getTitle(row) {
  return row['record_no'] || '';
}

function getContent(row) {
  const bigVal = row['summary'];
  if (bigVal) return String(bigVal).substring(0, 120);
  const parts = [];
      if (row['student_name'] != null && row['student_name'] !== '') parts.push('学生姓名: ' + row['student_name']);
      if (row['student_no'] != null && row['student_no'] !== '') parts.push('学号: ' + row['student_no']);
      if (row['building_name'] != null && row['building_name'] !== '') parts.push('楼栋名称: ' + row['building_name']);
      if (row['access_type'] != null && row['access_type'] !== '') parts.push('出入类型: ' + row['access_type']);
      if (row['access_time'] != null && row['access_time'] !== '') parts.push('出入时间: ' + row['access_time']);
  return parts.join('; ') || '暂无描述';
}

// === 日期处理 ===
function getDate(row) {
  return row?.['create_time'] || '';
}



// === 通用 CRUD ===
const importUploadUrl = computed(() => {
  const path = "/lowCode/data/" + tableName.value + "/import";
  if (typeof window.__HC_API_URL__ === "function") return window.__HC_API_URL__(path);
  return ((window.__HC_BASE_API__ || '') || "") + path;
});

onMounted(() => {
  loadOptions();
  loadModelPermission().finally(() => getList());
});

const activeTreeNodeKey = ref('');
// 默认全部展开（与原 default-expand-all 一致），仅记录被收起的节点
const collapsedTreeNodeKeys = ref([]);

const treeNodeLabel = (node) => String(node.label || node.name || '');

const treeNodeMatched = (node) => {
  if (!filterText.value) return true;
  if (treeNodeLabel(node).indexOf(filterText.value) !== -1) return true;
  return (node.children || []).some(treeNodeMatched);
};

const collectTreeNodeCards = (nodes, level, out) => {
  (nodes || []).forEach((node) => {
    if (!treeNodeMatched(node)) return;
    const children = Array.isArray(node.children) ? node.children : [];
    const key = node.id === undefined || node.id === null ? '' : String(node.id);
    const expanded = filterText.value ? true : !collapsedTreeNodeKeys.value.includes(key);
    out.push({ key: key, label: treeNodeLabel(node), level: level, hasChildren: children.length > 0, expanded: expanded, data: node });
    if (children.length > 0 && expanded) collectTreeNodeCards(children, level + 1, out);
  });
  return out;
};

const treeCards = computed(() => collectTreeNodeCards(treeData.value, 0, []));

const toggleTreeNode = (node) => {
  if (!node.hasChildren) return;
  const keys = collapsedTreeNodeKeys.value.slice();
  const idx = keys.indexOf(node.key);
  if (idx >= 0) {
    keys.splice(idx, 1);
  } else {
    keys.push(node.key);
  }
  collapsedTreeNodeKeys.value = keys;
};

const handleNodeClick = (node) => {
  activeTreeNodeKey.value = node.key;
  queryParams.value.access_type = node.data.id;
  handleQuery();
};

const resetTreeNodeSelection = () => {
  activeTreeNodeKey.value = '';
};

const loadOptions = async () => {
  access_typeOptions.value = [{"id":"进楼","label":"进楼","name":"进楼"},{"id":"出楼","label":"出楼","name":"出楼"},{"id":"临时外出","label":"临时外出","name":"临时外出"},{"id":"搬入","label":"搬入","name":"搬入"},{"id":"搬出","label":"搬出","name":"搬出"}];
  identify_typeOptions.value = [{"id":"刷卡","label":"刷卡","name":"刷卡"},{"id":"人脸","label":"人脸","name":"人脸"},{"id":"扫码","label":"扫码","name":"扫码"},{"id":"人工","label":"人工","name":"人工"}];
  sleep_statusOptions.value = [{"id":"正常归寝","label":"正常归寝","name":"正常归寝"},{"id":"晚归","label":"晚归","name":"晚归"},{"id":"未归","label":"未归","name":"未归"},{"id":"外出未归","label":"外出未归","name":"外出未归"}];
  // 加载左树数据
    treeData.value = [{"id":"进楼","label":"进楼","name":"进楼"},{"id":"出楼","label":"出楼","name":"出楼"},{"id":"临时外出","label":"临时外出","name":"临时外出"},{"id":"搬入","label":"搬入","name":"搬入"},{"id":"搬出","label":"搬出","name":"搬出"}];

};

const getList = () => {
  loading.value = true;
  // 时间轴全量加载（与日历模式一致）
  queryParams.value.pageSize = 9999;
  request({
    url: "/lowCode/data/" + tableName.value + "/list",
    method: "get",
    params: queryParams.value
  }).then(res => {
    // 按配置的日期字段降序（最新在前，空值沉底）
    const rows = res.rows || [];
    rows.sort((a, b) => {
      const va = a['create_time'] == null ? '' : String(a['create_time']);
      const vb = b['create_time'] == null ? '' : String(b['create_time']);
      if (!va && !vb) return 0;
      if (!va) return 1;
      if (!vb) return -1;
      return vb.localeCompare(va);
    });
    dataList.value = rows;
    total.value = res.total || 0;
    loading.value = false;
  });
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

const resetQuery = () => {
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  queryParams.value.record_no = undefined;
  queryParams.value.student_name = undefined;
  queryParams.value.building_name = undefined;
  queryParams.value.access_type = undefined;
  queryParams.value.access_time = undefined;
  queryParams.value.sleep_status = undefined;


  advancedParams.record_no = undefined;
  advancedParams.student_name = undefined;
  advancedParams.building_name = undefined;
  advancedParams.access_type = undefined;
  advancedParams.access_time = undefined;
  advancedParams.sleep_status = undefined;
  resetTreeNodeSelection();
  handleQuery();
};

const openForm = (mode, id, title) => {
  formMode.value = mode;
  formId.value = id || null;
  formTitle.value = title || "";
  formOpen.value = true;
};

const handleFormSuccess = () => {
  formOpen.value = false;
  getList();
};

const handleDialogClose = () => {
  getList();
};

const handleSwitchMode = (mode, id) => {
  formMode.value = mode;
  if (id) formId.value = id;
};

const getFormPath = () => {
  const path = "/dynamic/" + tableName.value + "/form";
  const appId = sessionStorage.getItem("App-Id");
  if (appId) return "/app/" + appId + path;
  return path;
};

const handleAdd = () => {
  if (modelPerm.canAdd !== 1) { ElMessage.warning('没有新增权限'); return; }
  openForm("add", null, "新增");
};
const handleUpdate = (row) => {
  if (modelPerm.canEdit !== 1) { ElMessage.warning('没有修改权限'); return; }
  const id = (ids.value.length === 1 ? ids.value[0] : null);
  if (!id) { ElMessage.warning("请选择一条数据"); return; }
  openForm("edit", id, "修改");
};
const handleCopy = (row) => {
  if (modelPerm.canAdd !== 1) { ElMessage.warning('没有新增权限'); return; }
  const id = (ids.value.length === 1 ? ids.value[0] : null);
  if (!id) { ElMessage.warning("请选择一条数据"); return; }
  openForm("copy", id, "复制");
};
const handleView = (row) => {
  if (modelPerm.canView !== 1) { ElMessage.warning('没有查看详情权限'); return; }
  openForm("view", row?.id, "查看");
};

const buildExportUrl = (mode) => {
  const params = new URLSearchParams();
  if (mode === "selected") params.set("ids", ids.value.join(","));
  Object.entries(queryParams.value).forEach(([key, val]) => {
    if (["pageNum", "pageSize"].includes(key)) return;
    if (val !== undefined && val !== null && val !== "") params.set(key, val);
  });
  const qs = params.toString();
  const path = "/lowCode/data/" + tableName.value + "/export" + (qs ? "?" + qs : "");
  return typeof window.__HC_API_URL__ === "function" ? window.__HC_API_URL__(path) : ((window.__HC_BASE_API__ || '') || "") + path;
};

const handleExport = (mode) => {
  if (modelPerm.canExport !== 1) { ElMessage.warning("没有导出权限"); return; }
  if (mode === "selected" && ids.value.length === 0) { ElMessage.warning("请先勾选要导出的数据"); return; }
  window.open(buildExportUrl(mode), "_blank");
};

const handleImport = () => {
  if (modelPerm.canImport !== 1) { ElMessage.warning("没有导入权限"); return; }
  importFile.value = null;
  uploadRef.value?.clearFiles?.();
  importDialogVisible.value = true;
};

const downloadTemplate = () => {
  const path = "/lowCode/data/" + tableName.value + "/importTemplate";
  const url = typeof window.__HC_API_URL__ === "function" ? window.__HC_API_URL__(path) : ((window.__HC_BASE_API__ || '') || "") + path;
  window.open(url, "_blank");
};

const handleImportFileChange = (file) => { importFile.value = file.raw; };

const handleImportSubmit = async () => {
  if (!importFile.value) { ElMessage.warning("请选择文件"); return; }
  importLoading.value = true;
  try {
    const formData = new FormData();
    formData.append("file", importFile.value);
    const res = await request({ url: "/lowCode/data/" + tableName.value + "/import", method: "post", data: formData, headers: { "Content-Type": "multipart/form-data" } });
    if (res.code === 200) { ElMessage.success("导入成功"); importDialogVisible.value = false; getList(); }
    else { ElMessage.error(res.msg || "导入失败"); }
  } catch (e) { ElMessage.error("导入失败"); }
  finally { importLoading.value = false; }
};

const handleBatchSubmit = async () => {
  if (modelPerm.canEdit !== 1) { ElMessage.warning("没有修改权限"); return; }
  if (!batchForm.field || batchForm.value === "" || batchForm.value === undefined) { ElMessage.warning("请选择字段和值"); return; }
  let targetIds = [];
  if (batchForm.scope === "selected") {
    targetIds = [...ids.value];
    if (targetIds.length === 0) { ElMessage.warning("请选择数据"); return; }
  } else {
    targetIds = dataList.value.map(item => item.id);
    if (targetIds.length === 0) { ElMessage.warning("当前列表无数据"); return; }
  }
  batchSubmitting.value = true;
  try {
    const payload = targetIds.map(id => ({ id, [batchForm.field]: batchForm.value }));
    const res = await request({ url: "/lowCode/data/" + tableName.value + "/batch", method: "put", data: payload });
    if (res.code === 200) { ElMessage.success("批量更新成功"); showBatchDialog.value = false; getList(); }
    else { ElMessage.error(res.msg || "批量更新失败"); }
  } finally { batchSubmitting.value = false; }
};



const moreActionHandlers = {
  copy: () => handleCopy(),
  batchOperate: () => {
    showBatchDialog.value = true;
  }
};

const handleMoreAction = (command) => {
  const handler = moreActionHandlers[command];
  if (handler) handler();
};

const handleDelete = (row) => {
  if (modelPerm.canDelete !== 1) { ElMessage.warning("没有删除权限"); return; }
  const delIds = row?.id || ids.value.join(",");
  ElMessageBox.confirm("是否确认删除选中的数据项？", "提示", { confirmButtonText: "确定", cancelButtonText: "取消", type: "warning" }).then(() => {
    return request({ url: "/lowCode/data/" + tableName.value + "/" + delIds, method: "delete" });
  }).then(() => { getList(); ElMessage.success("删除成功"); }).catch(() => {});
};

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_ArrowRight = resolveComponent("ArrowRight");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_form = resolveComponent("el-form");
  const _component_ArrowDown = resolveComponent("ArrowDown");
  const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
  const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
  const _component_el_dropdown = resolveComponent("el-dropdown");
  const _component_right_toolbar = resolveComponent("right-toolbar");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_image = resolveComponent("el-image");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_UploadFilled = resolveComponent("UploadFilled");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_row, { gutter: 20 }, {
      default: withCtx(() => [
        (showTree.value)
          ? (openBlock(), createBlock(_component_el_col, {
              key: 0,
              span: showTree.value ? 4 : 0,
              xs: 24,
              class: "tree-column"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_2, [
                  createVNode(_component_el_input, {
                    modelValue: filterText.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filterText).value = $event)),
                    placeholder: "搜索内容",
                    clearable: "",
                    "prefix-icon": "Search",
                    style: {"margin-bottom":"16px"}
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_3, [
                  createElementVNode("div", _hoisted_4, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(treeCards.value, (node) => {
                      return (openBlock(), createElementBlock("div", {
                        key: node.key,
                        class: normalizeClass(["tree-node-card", { 'has-children': node.hasChildren, active: node.key === activeTreeNodeKey.value }]),
                        style: normalizeStyle({ paddingLeft: 12 + node.level * 14 + 'px' }),
                        onClick: $event => (handleNodeClick(node))
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["node-arrow", { expanded: node.expanded, hidden: !node.hasChildren }]),
                          onClick: withModifiers($event => (toggleTreeNode(node)), ["stop"])
                        }, [
                          (node.hasChildren)
                            ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                                default: withCtx(() => [
                                  createVNode(_component_ArrowRight)
                                ]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ], 10, _hoisted_6),
                        createElementVNode("span", _hoisted_7, toDisplayString(node.label), 1)
                      ], 14, _hoisted_5))
                    }), 128)),
                    (treeCards.value.length === 0)
                      ? (openBlock(), createBlock(_component_el_empty, {
                          key: 0,
                          description: "暂无分类",
                          "image-size": 60
                        }))
                      : createCommentVNode("", true)
                  ])
                ])
              ]),
              _: 1
            }, 8, ["span"]))
          : createCommentVNode("", true),
        createVNode(_component_el_col, {
          span: showTree.value ? 20 : 24,
          xs: 24,
          style: {"position":"relative"}
        }, {
          default: withCtx(() => [
            createElementVNode("div", {
              class: "toggle-tree",
              onClick: _cache[1] || (_cache[1] = $event => (showTree.value = !showTree.value)),
              style: normalizeStyle({ left: showTree.value ? '-7px' : '0' })
            }, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(showTree.value ? 'ArrowLeft' : 'ArrowRight')))
                ]),
                _: 1
              })
            ], 4),
            withDirectives(createVNode(_component_el_form, {
              model: unref(queryParams),
              ref: "queryRef",
              inline: true,
              class: "query-form"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, { prop: "record_no" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: unref(queryParams).record_no,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((unref(queryParams).record_no) = $event)),
                      placeholder: "请输入记录编号",
                      clearable: "",
                      onKeyup: withKeys(handleQuery, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "student_name" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: unref(queryParams).student_name,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((unref(queryParams).student_name) = $event)),
                      placeholder: "请输入学生姓名",
                      clearable: "",
                      onKeyup: withKeys(handleQuery, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "student_no" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: unref(queryParams).student_no,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((unref(queryParams).student_no) = $event)),
                      placeholder: "请输入学号",
                      clearable: "",
                      onKeyup: withKeys(handleQuery, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "building_name" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: unref(queryParams).building_name,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((unref(queryParams).building_name) = $event)),
                      placeholder: "请输入楼栋名称",
                      clearable: "",
                      onKeyup: withKeys(handleQuery, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                (searchExpanded.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createVNode(_component_el_form_item, { prop: "access_type" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: unref(queryParams).access_type,
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((unref(queryParams).access_type) = $event)),
                            placeholder: "请选择出入类型",
                            clearable: "",
                            style: {"width":"200px"}
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(access_typeOptions.value, (opt) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: opt.id,
                                  label: opt.name,
                                  value: opt.id
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { prop: "access_time" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_date_picker, {
                            modelValue: unref(queryParams).access_time,
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((unref(queryParams).access_time) = $event)),
                            type: "date",
                            placeholder: "请选择出入时间",
                            "value-format": "YYYY-MM-DD",
                            clearable: "",
                            style: {"width":"200px"}
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { prop: "channel_no" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: unref(queryParams).channel_no,
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((unref(queryParams).channel_no) = $event)),
                            placeholder: "请输入通道编号",
                            clearable: "",
                            onKeyup: withKeys(handleQuery, ["enter"])
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { prop: "identify_type" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: unref(queryParams).identify_type,
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((unref(queryParams).identify_type) = $event)),
                            placeholder: "请选择识别方式",
                            clearable: "",
                            style: {"width":"200px"}
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(identify_typeOptions.value, (opt) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: opt.id,
                                  label: opt.name,
                                  value: opt.id
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { prop: "sleep_status" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: unref(queryParams).sleep_status,
                            "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((unref(queryParams).sleep_status) = $event)),
                            placeholder: "请选择归寝状态",
                            clearable: "",
                            style: {"width":"200px"}
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(sleep_statusOptions.value, (opt) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: opt.id,
                                  label: opt.name,
                                  value: opt.id
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ], 64))
                  : createCommentVNode("", true),
                createVNode(_component_el_form_item, null, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: handleQuery
                    }, {
                      default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: resetQuery
                    }, {
                      default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          icon: "Operation",
                          onClick: _cache[11] || (_cache[11] = $event => (showAdvancedQuery.value = true))
                        }, {
                          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                            createTextVNode("高级查询", -1)
                          ]))]),
                          _: 1
                        }))
                      ,
                    (_ctx.overflowQuery)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          link: "",
                          type: "primary",
                          onClick: _cache[12] || (_cache[12] = $event => (searchExpanded.value = !searchExpanded.value))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(searchExpanded.value ? '收起' : '展开'), 1),
                            createVNode(_component_el_icon, { class: "el-icon--right" }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(searchExpanded.value ? 'ArrowUp' : 'ArrowDown')))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]), [
              [vShow, showSearch.value]
            ]),
            createVNode(_component_el_row, {
              gutter: 10,
              class: "mb8"
            }, {
              default: withCtx(() => [
                (modelPerm.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 0,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_button, {
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: handleAdd
                        }, {
                          default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                            createTextVNode("新增", -1)
                          ]))]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (modelPerm.canEdit === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 1,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_button, {
                          type: "success",
                          plain: "",
                          icon: "Edit",
                          disabled: single.value,
                          onClick: _cache[13] || (_cache[13] = $event => (handleUpdate()))
                        }, {
                          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (modelPerm.canDelete === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 2,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_button, {
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: multiple.value,
                          onClick: handleDelete
                        }, {
                          default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (modelPerm.canImport === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 3,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_button, {
                          type: "info",
                          plain: "",
                          icon: "Upload",
                          onClick: handleImport
                        }, {
                          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (modelPerm.canExport === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 4,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_dropdown, { onCommand: handleExport }, {
                          dropdown: withCtx(() => [
                            createVNode(_component_el_dropdown_menu, null, {
                              default: withCtx(() => [
                                createVNode(_component_el_dropdown_item, {
                                  command: "selected",
                                  disabled: multiple.value
                                }, {
                                  default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                    createTextVNode("导出所选", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled"]),
                                createVNode(_component_el_dropdown_item, { command: "all" }, {
                                  default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                    createTextVNode("导出全部", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "warning",
                              plain: "",
                              icon: "Download"
                            }, {
                              default: withCtx(() => [
                                _cache[41] || (_cache[41] = createTextVNode("导出", -1)),
                                createVNode(_component_el_icon, { class: "el-icon--right" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_ArrowDown)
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
                    }))
                  : createCommentVNode("", true),
                (modelPerm.canAdd === 1 || modelPerm.canEdit === 1)
                  ? (openBlock(), createBlock(_component_el_col, {
                      key: 5,
                      span: 1.5
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_dropdown, {
                          trigger: "click",
                          onCommand: handleMoreAction
                        }, {
                          dropdown: withCtx(() => [
                            createVNode(_component_el_dropdown_menu, null, {
                              default: withCtx(() => [
                                (modelPerm.canAdd === 1)
                                  ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                      key: 0,
                                      command: "copy",
                                      disabled: single.value
                                    }, {
                                      default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                        createTextVNode("复制", -1)
                                      ]))]),
                                      _: 1
                                    }, 8, ["disabled"]))
                                  : createCommentVNode("", true),
                                (modelPerm.canEdit === 1)
                                  ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                      key: 1,
                                      command: "batchOperate"
                                    }, {
                                      default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                        createTextVNode("批量操作", -1)
                                      ]))]),
                                      _: 1
                                    }))
                                  : createCommentVNode("", true)
                              ]),
                              _: 1
                            })
                          ]),
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "primary",
                              plain: "",
                              icon: "MoreFilled"
                            }, {
                              default: withCtx(() => [
                                _cache[44] || (_cache[44] = createTextVNode("更多操作", -1)),
                                createVNode(_component_el_icon, { class: "el-icon--right" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_ArrowDown)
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
                    }))
                  : createCommentVNode("", true),
                createVNode(_component_right_toolbar, {
                  showSearch: showSearch.value,
                  "onUpdate:showSearch": _cache[14] || (_cache[14] = $event => ((showSearch).value = $event)),
                  onQueryTable: getList
                }, null, 8, ["showSearch"])
              ]),
              _: 1
            }),
            withDirectives((openBlock(), createElementBlock("div", _hoisted_8, [
              (dataList.value.length)
                ? (openBlock(), createBlock(_component_el_timeline, { key: 0 }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (row) => {
                        return (openBlock(), createBlock(_component_el_timeline_item, {
                          key: row.id,
                          timestamp: getDate(row),
                          placement: "top"
                        }, {
                          default: withCtx(() => [
                            createElementVNode("div", {
                              style: {"display":"flex","gap":"12px","padding":"8px 0","cursor":"pointer"},
                              onClick: $event => (handleView(row))
                            }, [
                              createElementVNode("div", _hoisted_10, [
                                createElementVNode("div", _hoisted_11, [
                                  createElementVNode("div", _hoisted_12, toDisplayString(getTitle(row)), 1),
                                  createElementVNode("div", _hoisted_13, toDisplayString(getContent(row)), 1)
                                ])
                              ])
                            ], 8, _hoisted_9)
                          ]),
                          _: 2
                        }, 1032, ["timestamp"]))
                      }), 128))
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              (!dataList.value.length && !loading.value)
                ? (openBlock(), createBlock(_component_el_empty, {
                    key: 1,
                    description: "暂无数据"
                  }))
                : createCommentVNode("", true)
            ])), [
              [_directive_loading, loading.value]
            ])
          ]),
          _: 1
        }, 8, ["span"])
      ]),
      _: 1
    }),
    createVNode(_component_el_dialog, {
      modelValue: galleryVisible.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((galleryVisible).value = $event)),
      title: "图片预览",
      width: "700px",
      "append-to-body": "",
      "destroy-on-close": "",
      top: "5vh"
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_17, "共 " + toDisplayString(galleryImages.value.length) + " 张图片", 1)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_14, [
          (galleryImages.value.length)
            ? (openBlock(), createBlock(_component_el_image, {
                key: 0,
                src: galleryImages.value[galleryIndex.value],
                fit: "contain",
                style: {"max-width":"100%","max-height":"60vh","border-radius":"4px"},
                "preview-src-list": galleryImages.value,
                "initial-index": galleryIndex.value,
                "preview-teleported": ""
              }, null, 8, ["src", "preview-src-list", "initial-index"]))
            : createCommentVNode("", true),
          (galleryImages.value.length > 1)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(galleryImages.value, (url, idx) => {
                  return (openBlock(), createElementBlock("div", {
                    key: idx,
                    class: normalizeClass(["gallery-thumb-item", { active: idx === galleryIndex.value }]),
                    style: normalizeStyle([{"width":"60px","height":"60px","border-radius":"4px","overflow":"hidden","cursor":"pointer","border":"2px solid transparent"}, idx === galleryIndex.value ? 'border-color:#409eff;' : '']),
                    onClick: $event => (galleryIndex.value = idx)
                  }, [
                    createVNode(_component_el_image, {
                      src: url,
                      fit: "cover",
                      style: {"width":"100%","height":"100%"},
                      lazy: ""
                    }, null, 8, ["src"])
                  ], 14, _hoisted_16))
                }), 128))
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((formOpen).value = $event)),
      width: "1120px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: importDialogVisible.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((importDialogVisible).value = $event)),
      title: "数据导入",
      width: "500px",
      "append-to-body": "",
      "destroy-on-close": "",
      onClose: handleDialogClose
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[17] || (_cache[17] = $event => (importDialogVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[50] || (_cache[50] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleImportSubmit,
          loading: importLoading.value
        }, {
          default: withCtx(() => [...(_cache[51] || (_cache[51] = [
            createTextVNode("确认导入", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_18, [
          createVNode(_component_el_button, {
            icon: "Download",
            onClick: downloadTemplate,
            style: {"margin-bottom":"15px"}
          }, {
            default: withCtx(() => [...(_cache[47] || (_cache[47] = [
              createTextVNode("下载模板", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_upload, {
            ref_key: "uploadRef",
            ref: uploadRef,
            action: importUploadUrl.value,
            "auto-upload": false,
            "on-change": handleImportFileChange,
            limit: 1,
            accept: ".xlsx,.xls,.csv",
            drag: "",
            headers: uploadHeaders.value
          }, {
            tip: withCtx(() => [...(_cache[48] || (_cache[48] = [
              createElementVNode("div", { class: "el-upload__tip text-center" }, "支持 .xlsx .xls .csv 格式", -1)
            ]))]),
            default: withCtx(() => [
              createVNode(_component_el_icon, { class: "el-icon--upload" }, {
                default: withCtx(() => [
                  createVNode(_component_UploadFilled)
                ]),
                _: 1
              }),
              _cache[49] || (_cache[49] = createElementVNode("div", { class: "el-upload__text" }, [
                createTextVNode("拖拽文件到此处，或"),
                createElementVNode("em", null, "点击上传")
              ], -1))
            ]),
            _: 1
          }, 8, ["action", "headers"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: showBatchDialog.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((showBatchDialog).value = $event)),
      title: "批量操作",
      width: "500px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[21] || (_cache[21] = $event => (showBatchDialog.value = false))
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleBatchSubmit,
          loading: batchSubmitting.value
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("确认更新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: batchForm,
          "label-width": "110px"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "选择字段" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: batchForm.field,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((batchForm.field) = $event)),
                  placeholder: "请选择要批量修改的字段",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "数据范围" }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_group, {
                  modelValue: batchForm.scope,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((batchForm.scope) = $event))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio, { value: "selected" }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("所选数据", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_radio, { value: "all" }, {
                      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                        createTextVNode("全部数据", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            (batchForm.field)
              ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  label: "设置值"
                }))
              : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: showAdvancedQuery.value,
      "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((showAdvancedQuery).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, { onClick: handleAdvancedReset }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleAdvancedQuery
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("查询", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: advancedParams,
          "label-width": "100px"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "记录编号",
              prop: "record_no"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.record_no,
                  "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((advancedParams.record_no) = $event)),
                  placeholder: "请输入记录编号",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "学生姓名",
              prop: "student_name"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.student_name,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((advancedParams.student_name) = $event)),
                  placeholder: "请输入学生姓名",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "学号",
              prop: "student_no"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.student_no,
                  "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((advancedParams.student_no) = $event)),
                  placeholder: "请输入学号",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "楼栋名称",
              prop: "building_name"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.building_name,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((advancedParams.building_name) = $event)),
                  placeholder: "请输入楼栋名称",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "出入类型",
              prop: "access_type"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.access_type,
                  "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((advancedParams.access_type) = $event)),
                  placeholder: "请选择出入类型",
                  clearable: "",
                  style: {"width":"200px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(access_typeOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "出入时间",
              prop: "access_time"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: advancedParams.access_time,
                  "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((advancedParams.access_time) = $event)),
                  type: "date",
                  placeholder: "请选择出入时间",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  style: {"width":"200px"}
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "通道编号",
              prop: "channel_no"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.channel_no,
                  "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((advancedParams.channel_no) = $event)),
                  placeholder: "请输入通道编号",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "识别方式",
              prop: "identify_type"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.identify_type,
                  "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((advancedParams.identify_type) = $event)),
                  placeholder: "请选择识别方式",
                  clearable: "",
                  style: {"width":"200px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(identify_typeOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "归寝状态",
              prop: "sleep_status"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.sleep_status,
                  "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((advancedParams.sleep_status) = $event)),
                  placeholder: "请选择归寝状态",
                  clearable: "",
                  style: {"width":"200px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(sleep_statusOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: previewOpen.value,
      "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((previewOpen).value = $event)),
      title: previewTitle.value,
      width: "90%",
      top: "2vh",
      class: "preview-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_19, [
          (previewSrc.value)
            ? (openBlock(), createElementBlock("iframe", {
                key: 0,
                src: previewSrc.value,
                frameborder: "0",
                width: "100%",
                height: "100%"
              }, null, 8, _hoisted_20))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-6fe3e7e2"]]);

export { Page, Page as default };
