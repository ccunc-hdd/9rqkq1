const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, toDisplayString, withModifiers, createBlock, createTextVNode, createCommentVNode, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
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
const _hoisted_3 = { class: "ml-tl-list" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "ml-tl-body" };
const _hoisted_6 = { class: "ml-tl-time" };
const _hoisted_7 = { class: "ml-tl-main" };
const _hoisted_8 = { class: "ml-tl-text" };
const _hoisted_9 = { class: "custom-title" };
const _hoisted_10 = { class: "custom-label" };
const _hoisted_11 = { class: "custom-label" };
const _hoisted_12 = { class: "custom-label" };
const _hoisted_13 = { class: "ml-drawer-head" };
const _hoisted_14 = { class: "ml-cat-list" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_17 = { class: "ml-drawer-head" };
const _hoisted_18 = { class: "ml-adv-body" };
const _hoisted_19 = { class: "ml-adv-field" };
const _hoisted_20 = { class: "ml-adv-field" };
const _hoisted_21 = { class: "ml-adv-field" };
const _hoisted_22 = { class: "ml-adv-field" };
const _hoisted_23 = { class: "ml-adv-actions" };
const tableName = 'lc_dorm_access';
const modelId = '372633708089446400';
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
  record_no: '',
  access_type: '',
  student_name: '',
  building_name: '',
  access_time: '',
  sleep_status: '',
  pageNum: 1,
  pageSize: 9999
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
const access_typeOptions = ref([]);
const identify_typeOptions = ref([]);
const sleep_statusOptions = ref([]);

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
  access_typeOptions.value = [{"id":"进楼","label":"进楼","name":"进楼"},{"id":"出楼","label":"出楼","name":"出楼"},{"id":"临时外出","label":"临时外出","name":"临时外出"},{"id":"搬入","label":"搬入","name":"搬入"},{"id":"搬出","label":"搬出","name":"搬出"}];
  identify_typeOptions.value = [{"id":"刷卡","label":"刷卡","name":"刷卡"},{"id":"人脸","label":"人脸","name":"人脸"},{"id":"扫码","label":"扫码","name":"扫码"},{"id":"人工","label":"人工","name":"人工"}];
  sleep_statusOptions.value = [{"id":"正常归寝","label":"正常归寝","name":"正常归寝"},{"id":"晚归","label":"晚归","name":"晚归"},{"id":"未归","label":"未归","name":"未归"},{"id":"外出未归","label":"外出未归","name":"外出未归"}];
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.record_no !== '' && queryParams.record_no != null) params.record_no = queryParams.record_no;
  if (queryParams.access_type !== '' && queryParams.access_type != null) params.access_type = queryParams.access_type;
  if (queryParams.student_name !== '' && queryParams.student_name != null) params.student_name = queryParams.student_name;
  if (queryParams.building_name !== '' && queryParams.building_name != null) params.building_name = queryParams.building_name;
  if (queryParams.access_time !== '' && queryParams.access_time != null) params.access_time = queryParams.access_time;
  if (queryParams.sleep_status !== '' && queryParams.sleep_status != null) params.sleep_status = queryParams.sleep_status;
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
      // 时间轴：按配置的日期字段降序（最新在前，空值沉底）
      dataList.value.sort((a, b) => {
        const va = a['create_time'] == null ? '' : String(a['create_time']);
        const vb = b['create_time'] == null ? '' : String(b['create_time']);
        if (!va && !vb) return 0;
        if (!va) return 1;
        if (!vb) return -1;
        return vb.localeCompare(va);
      });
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
const flatTreeOptions = computed(() => flattenOptions(access_typeOptions.value));
const selectCat = (id) => {
  queryParams.access_type = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showAccessTimeDate = ref(false);
const dateValAccessTime = ref(todayArr());
const showSleepStatusPicker = ref(false);
const pickerColumnsSleepStatus = computed(() => flattenOptions(sleep_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.student_name = '';
  queryParams.building_name = '';
  queryParams.access_time = '';
  queryParams.sleep_status = '';
};

// 时间字段解析（展示形式：时间轴/日历/甘特图）
const getDate = (item) => {
  const val = item && item['create_time'];
  return val ? String(val).substring(0, 10) : '';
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
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.record_no,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.record_no) = $event)),
        placeholder: "请输入记录编号",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[26] || (_cache[26] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[27] || (_cache[27] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[5] || (_cache[5] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
                return (openBlock(), createElementBlock("div", {
                  key: item.id,
                  class: "ml-tl-item",
                  onClick: $event => (handleView(item))
                }, [
                  _cache[30] || (_cache[30] = createElementVNode("div", { class: "ml-tl-rail" }, [
                    createElementVNode("span", { class: "ml-tl-dot" })
                  ], -1)),
                  createElementVNode("div", _hoisted_5, [
                    createElementVNode("div", _hoisted_6, toDisplayString(getDate(item) || '未设置时间'), 1),
                    createElementVNode("div", _hoisted_7, [
                      createElementVNode("div", _hoisted_8, [
                        createElementVNode("span", _hoisted_9, toDisplayString(item.record_no || '业务单据'), 1),
                        createElementVNode("div", _hoisted_10, "学生姓名: " + toDisplayString(item.student_name || '无'), 1),
                        createElementVNode("div", _hoisted_11, "学号: " + toDisplayString(item.student_no || '无'), 1),
                        createElementVNode("div", _hoisted_12, "楼栋名称: " + toDisplayString(item.building_name || '无'), 1)
                      ])
                    ]),
                    createElementVNode("div", {
                      class: "ml-ops-row",
                      onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
                    }, [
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
                              default: withCtx(() => [...(_cache[28] || (_cache[28] = [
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
                              default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ], 8, _hoisted_4))
              }), 128))
            ])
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
      "onUpdate:show": _cache[9] || (_cache[9] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_13, [
          _cache[31] || (_cache[31] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[7] || (_cache[7] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_14, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.access_type === '' }]),
            onClick: _cache[8] || (_cache[8] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.access_type) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_15))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_17, [
          _cache[32] || (_cache[32] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[10] || (_cache[10] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            _cache[33] || (_cache[33] = createElementVNode("div", { class: "ml-adv-label" }, "学生姓名", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.student_name,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((queryParams.student_name) = $event)),
              placeholder: "请输入学生姓名"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_20, [
            _cache[34] || (_cache[34] = createElementVNode("div", { class: "ml-adv-label" }, "楼栋名称", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.building_name,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((queryParams.building_name) = $event)),
              placeholder: "请输入楼栋名称"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_21, [
            _cache[35] || (_cache[35] = createElementVNode("div", { class: "ml-adv-label" }, "出入时间", -1)),
            createVNode(_component_van_field, {
              "model-value": queryParams.access_time,
              readonly: "",
              "is-link": "",
              placeholder: "请选择出入时间",
              onClick: _cache[13] || (_cache[13] = $event => (showAccessTimeDate.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showAccessTimeDate.value,
            "onUpdate:show": _cache[17] || (_cache[17] = $event => ((showAccessTimeDate).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_date_picker, {
                modelValue: dateValAccessTime.value,
                "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((dateValAccessTime).value = $event)),
                title: '选择出入时间',
                onConfirm: _cache[15] || (_cache[15] = (val) => { queryParams.access_time = val.selectedValues.join('-'); showAccessTimeDate.value = false; }),
                onCancel: _cache[16] || (_cache[16] = $event => (showAccessTimeDate.value = false))
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_22, [
            _cache[36] || (_cache[36] = createElementVNode("div", { class: "ml-adv-label" }, "归寝状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(sleep_statusOptions.value, queryParams.sleep_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择归寝状态",
              onClick: _cache[18] || (_cache[18] = $event => (showSleepStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showSleepStatusPicker.value,
            "onUpdate:show": _cache[21] || (_cache[21] = $event => ((showSleepStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsSleepStatus.value,
                title: '选择归寝状态',
                onConfirm: _cache[19] || (_cache[19] = (val) => { queryParams.sleep_status = val.selectedValues[0]; showSleepStatusPicker.value = false; }),
                onCancel: _cache[20] || (_cache[20] = $event => (showSleepStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_23, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[38] || (_cache[38] = [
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
      "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showDetail).value = $event)),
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
              onCancel: _cache[23] || (_cache[23] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[25] || (_cache[25] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-070018da"]]);

export { Page, Page as default };
