const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-list-container" };
const _hoisted_2 = { class: "ml-topbar" };
const _hoisted_3 = { class: "custom-title" };
const _hoisted_4 = { class: "custom-label" };
const _hoisted_5 = { class: "custom-label" };
const _hoisted_6 = { class: "custom-label" };
const _hoisted_7 = { class: "ml-drawer-head" };
const _hoisted_8 = { class: "ml-cat-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_11 = { class: "ml-drawer-head" };
const _hoisted_12 = { class: "ml-adv-body" };
const _hoisted_13 = { class: "ml-adv-field" };
const _hoisted_14 = { class: "ml-adv-field" };
const _hoisted_15 = { class: "ml-adv-field" };
const _hoisted_16 = { class: "ml-adv-field" };
const _hoisted_17 = { class: "ml-adv-field" };
const _hoisted_18 = { class: "ml-adv-field" };
const _hoisted_19 = { class: "ml-adv-actions" };
const tableName = 'lc_dorm_checkin';
const modelId = '372633678368608256';
// 默认无权，权限加载完成后再显示按钮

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
const DynamicRenderer = window.DynamicRenderer || (window.__HC_VUE__ ? window.__HC_VUE__.resolveComponent("DynamicRenderer") : "DynamicRenderer");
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


const metadataStore = useMetadataStore();
const dataList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const queryParams = reactive({
  apply_no: '',
  college: '',
  student_name: '',
  student_no: '',
  apply_type: '',
  apply_date: '',
  check_status: '',
  apply_status: '',
  pageNum: 1,
  pageSize: 20
});

// 通用工具：把树形选项展平（分类抽屉 / 选择器共用）
const flattenOptions = (list, depth) => {
  const out = [];
  (list || []).forEach(n => {
    out.push({ id: n.id, label: n.name || n.label || n.id, _depth: depth || 0 });
    if (n.children && n.children.length) out.push(...flattenOptions(n.children, (depth || 0) + 1));
  });
  return out;
};
const todayArr = () => {
  const d = new Date();
  return [String(d.getFullYear()), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')];
};

const category_idOptions = ref([]);
const genderOptions = ref([]);
const collegeOptions = ref([]);
const gradeOptions = ref([]);
const apply_typeOptions = ref([]);
const expect_room_typeOptions = ref([]);
const check_statusOptions = ref([]);
const apply_statusOptions = ref([]);

const showDetail = ref(false);
const currentId = ref(null);
const formMode = ref('view');

const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (key === 'loaded') return;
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
  } finally {
    modelPerm.loaded = true;
  }
};

const confirmVisible = ref(false);
const confirmMsg = ref('');
const confirmAction = ref(null);

onMounted(async () => {
  const appId = sessionStorage.getItem('App-Id');
  metadataStore.getCategoryTree(tableName + '_category_id', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('cascader')) {
      category_idOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      category_idOptions.value = data || [];
    }
  });
  genderOptions.value = [{"id":"男","label":"男","name":"男"},{"id":"女","label":"女","name":"女"}];
  metadataStore.getCategoryTree(tableName + '_college', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('select')) {
      collegeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      collegeOptions.value = data || [];
    }
  });
  gradeOptions.value = [{"id":"2023级","label":"2023级","name":"2023级"},{"id":"2024级","label":"2024级","name":"2024级"},{"id":"2025级","label":"2025级","name":"2025级"},{"id":"2026级","label":"2026级","name":"2026级"}];
  apply_typeOptions.value = [{"id":"新生入住","label":"新生入住","name":"新生入住"},{"id":"返校入住","label":"返校入住","name":"返校入住"},{"id":"调宿后入住","label":"调宿后入住","name":"调宿后入住"}];
  expect_room_typeOptions.value = [{"id":"四人间","label":"四人间","name":"四人间"},{"id":"六人间","label":"六人间","name":"六人间"},{"id":"八人间","label":"八人间","name":"八人间"},{"id":"套间","label":"套间","name":"套间"}];
  check_statusOptions.value = [{"id":"待初审","label":"待初审","name":"待初审"},{"id":"待复审","label":"待复审","name":"待复审"},{"id":"已批准","label":"已批准","name":"已批准"},{"id":"已退回","label":"已退回","name":"已退回"}];
  apply_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"已提交","label":"已提交","name":"已提交"},{"id":"已分配","label":"已分配","name":"已分配"},{"id":"已完成","label":"已完成","name":"已完成"}];
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.apply_no !== '' && queryParams.apply_no != null) params.apply_no = queryParams.apply_no;
  if (queryParams.college !== '' && queryParams.college != null) params.college = queryParams.college;
  if (queryParams.student_name !== '' && queryParams.student_name != null) params.student_name = queryParams.student_name;
  if (queryParams.student_no !== '' && queryParams.student_no != null) params.student_no = queryParams.student_no;
  if (queryParams.apply_type !== '' && queryParams.apply_type != null) params.apply_type = queryParams.apply_type;
  if (queryParams.apply_date !== '' && queryParams.apply_date != null) params.apply_date = queryParams.apply_date;
  if (queryParams.check_status !== '' && queryParams.check_status != null) params.check_status = queryParams.check_status;
  if (queryParams.apply_status !== '' && queryParams.apply_status != null) params.apply_status = queryParams.apply_status;
  return params;
};

const onLoad = async () => {
  loading.value = true;
  if (queryParams.pageNum === 1) {
    dataList.value = [];
    refreshing.value = false;
  }
  try {
    const res = await request({ url: `/lowCode/data/${tableName}/list`, method: 'get', params: buildQueryParams() });
    if (res.code === 200) {
      dataList.value.push(...res.rows);
      if (dataList.value.length >= (res.total || 0)) finished.value = true;
      queryParams.pageNum++;
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => {
  onRefresh();
};

const onRefresh = () => {
  // 已有请求在加载中（如首次 van-list 自动加载）时跳过，避免并发重复请求
  if (loading.value) {
    refreshing.value = false;
    return;
  }
  queryParams.pageNum = 1;
  finished.value = false;
  loading.value = true;
  onLoad();
};

const catDrawerVisible = ref(false);
const flatTreeOptions = computed(() => flattenOptions(collegeOptions.value));
const selectCat = (id) => {
  queryParams.college = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showApplyTypePicker = ref(false);
const pickerColumnsApplyType = computed(() => flattenOptions(apply_typeOptions.value).map(o => ({ text: o.label, value: o.id })));
const showApplyDateDate = ref(false);
const dateValApplyDate = ref(todayArr());
const showCheckStatusPicker = ref(false);
const pickerColumnsCheckStatus = computed(() => flattenOptions(check_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const showApplyStatusPicker = ref(false);
const pickerColumnsApplyStatus = computed(() => flattenOptions(apply_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.student_name = '';
  queryParams.student_no = '';
  queryParams.apply_type = '';
  queryParams.apply_date = '';
  queryParams.check_status = '';
  queryParams.apply_status = '';
};


const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    vant.showToast('没有新增权限');
    return;
  }
  currentId.value = null;
  formMode.value = 'add';
  showDetail.value = true;
};

const handleView = (item) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    vant.showToast('没有查看详情权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'view';
  showDetail.value = true;
};

/** 详情弹窗内切换表单模式（如详情页点「编辑」） */
const handleSwitchMode = (mode) => {
  formMode.value = mode;
};

const handleUpdate = (item) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'edit';
  showDetail.value = true;
};

const handleDelete = (item) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    vant.showToast('没有删除权限');
    return;
  }
  confirmMsg.value = '确定要删除该数据吗？';
  confirmAction.value = async () => {
    const res = await request({ url: `/lowCode/data/${tableName}/${item.id}`, method: 'delete' });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('删除成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};



const onConfirmAction = () => {
  if (confirmAction.value) confirmAction.value();
};

const handleSuccess = () => {
  showDetail.value = false;
  onRefresh();
};

const getFormPath = () => {
  const path = `/dynamic/${tableName}/form`;
  const appId = sessionStorage.getItem('App-Id');
  const base = appId ? `/app/${appId}` : '';
  return `${base}/mobile${path}`;
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.apply_no,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.apply_no) = $event)),
        placeholder: "请输入申请单号",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[33] || (_cache[33] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[34] || (_cache[34] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[4] || (_cache[4] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
              return (openBlock(), createBlock(_component_van_cell, {
                key: item.id,
                class: "list-item",
                onClick: $event => (handleView(item))
              }, {
                title: withCtx(() => [
                  createElementVNode("span", _hoisted_3, toDisplayString(item.apply_no || '业务单据'), 1)
                ]),
                label: withCtx(() => [
                  createElementVNode("div", _hoisted_4, "学生姓名: " + toDisplayString(item.student_name || '无'), 1),
                  createElementVNode("div", _hoisted_5, "学号: " + toDisplayString(item.student_no || '无'), 1),
                  createElementVNode("div", _hoisted_6, "性别: " + toDisplayString(getLabel(genderOptions.value, item.gender) || '无'), 1)
                ]),
                value: withCtx(() => [
                  createElementVNode("div", {
                    class: "item-ops",
                    onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                  }, [
                    (modelPerm.canEdit === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "mini",
                          type: "primary",
                          plain: "",
                          onClick: $event => (handleUpdate(item))
                        }, {
                          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canDelete === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "mini",
                          type: "danger",
                          plain: "",
                          onClick: $event => (handleDelete(item))
                        }, {
                          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (modelPerm.canAdd === 1)
      ? (openBlock(), createBlock(_component_van_button, {
          key: 0,
          icon: "plus",
          type: "primary",
          round: "",
          class: "add-btn",
          onClick: handleAdd
        }))
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: catDrawerVisible.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[37] || (_cache[37] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[6] || (_cache[6] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.college === '' }]),
            onClick: _cache[7] || (_cache[7] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.college) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_9))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[29] || (_cache[29] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_11, [
          _cache[38] || (_cache[38] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[9] || (_cache[9] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[39] || (_cache[39] = createElementVNode("div", { class: "ml-adv-label" }, "学生姓名", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.student_name,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((queryParams.student_name) = $event)),
              placeholder: "请输入学生姓名"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_14, [
            _cache[40] || (_cache[40] = createElementVNode("div", { class: "ml-adv-label" }, "学号", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.student_no,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((queryParams.student_no) = $event)),
              placeholder: "请输入学号"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_15, [
            _cache[41] || (_cache[41] = createElementVNode("div", { class: "ml-adv-label" }, "申请类型", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(apply_typeOptions.value, queryParams.apply_type),
              readonly: "",
              "is-link": "",
              placeholder: "请选择申请类型",
              onClick: _cache[12] || (_cache[12] = $event => (showApplyTypePicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showApplyTypePicker.value,
            "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showApplyTypePicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsApplyType.value,
                title: '选择申请类型',
                onConfirm: _cache[13] || (_cache[13] = (val) => { queryParams.apply_type = val.selectedValues[0]; showApplyTypePicker.value = false; }),
                onCancel: _cache[14] || (_cache[14] = $event => (showApplyTypePicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_16, [
            _cache[42] || (_cache[42] = createElementVNode("div", { class: "ml-adv-label" }, "申请日期", -1)),
            createVNode(_component_van_field, {
              "model-value": queryParams.apply_date,
              readonly: "",
              "is-link": "",
              placeholder: "请选择申请日期",
              onClick: _cache[16] || (_cache[16] = $event => (showApplyDateDate.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showApplyDateDate.value,
            "onUpdate:show": _cache[20] || (_cache[20] = $event => ((showApplyDateDate).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_date_picker, {
                modelValue: dateValApplyDate.value,
                "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((dateValApplyDate).value = $event)),
                title: '选择申请日期',
                onConfirm: _cache[18] || (_cache[18] = (val) => { queryParams.apply_date = val.selectedValues.join('-'); showApplyDateDate.value = false; }),
                onCancel: _cache[19] || (_cache[19] = $event => (showApplyDateDate.value = false))
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_17, [
            _cache[43] || (_cache[43] = createElementVNode("div", { class: "ml-adv-label" }, "审核状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(check_statusOptions.value, queryParams.check_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择审核状态",
              onClick: _cache[21] || (_cache[21] = $event => (showCheckStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showCheckStatusPicker.value,
            "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showCheckStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsCheckStatus.value,
                title: '选择审核状态',
                onConfirm: _cache[22] || (_cache[22] = (val) => { queryParams.check_status = val.selectedValues[0]; showCheckStatusPicker.value = false; }),
                onCancel: _cache[23] || (_cache[23] = $event => (showCheckStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_18, [
            _cache[44] || (_cache[44] = createElementVNode("div", { class: "ml-adv-label" }, "申请状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(apply_statusOptions.value, queryParams.apply_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择申请状态",
              onClick: _cache[25] || (_cache[25] = $event => (showApplyStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showApplyStatusPicker.value,
            "onUpdate:show": _cache[28] || (_cache[28] = $event => ((showApplyStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsApplyStatus.value,
                title: '选择申请状态',
                onConfirm: _cache[26] || (_cache[26] = (val) => { queryParams.apply_status = val.selectedValues[0]; showApplyStatusPicker.value = false; }),
                onCancel: _cache[27] || (_cache[27] = $event => (showApplyStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: showDetail.value,
      "onUpdate:show": _cache[31] || (_cache[31] = $event => ((showDetail).value = $event)),
      position: "right",
      style: { width: '100%', height: '100%' }
    }, {
      default: withCtx(() => [
        (showDetail.value)
          ? (openBlock(), createBlock(unref(DynamicRenderer), {
              key: 0,
              path: getFormPath(),
              id: currentId.value,
              mode: formMode.value,
              onSuccess: handleSuccess,
              onCancel: _cache[30] || (_cache[30] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[32] || (_cache[32] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fdd53cc6"]]);

export { Page, Page as default };
