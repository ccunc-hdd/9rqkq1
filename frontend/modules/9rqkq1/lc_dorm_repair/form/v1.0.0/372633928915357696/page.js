const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, toDisplayString, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, createElementVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const metadataStore = useMetadataStore();

const props = __props;

const route = useRoute();
const router = useRouter();
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('372633778490839040');
const tableName = ref('lc_dorm_repair');
const appId = ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};


// === 选项卡状态 ===
const activeTabName = ref("detail");

const repair_typeOptions = ref([]);
const urgencyOptions = ref([]);
const repair_statusOptions = ref([]);

const form = reactive({
  repair_no: undefined,
  reporter: undefined,
  contact_phone: undefined,
  building_name: undefined,
  room_no: undefined,
  repair_type: undefined,
  repair_content: undefined,
  scene_photo: undefined,
  urgency: undefined,
  report_time: undefined,
  expect_time: undefined,
  repairman: undefined,
  repair_status: undefined,
  deal_deadline: undefined,
  task_rel: undefined,
  material_rel: undefined,
  eval_rel: undefined,
});

const rules = reactive({
  repair_no: [{ required: true, message: '请输入报修单号', trigger: 'blur' }],
  reporter: [{ required: true, message: '请输入报修人', trigger: 'blur' }],
  building_name: [{ required: true, message: '请输入楼栋名称', trigger: 'blur' }],
  room_no: [{ required: true, message: '请输入房间号', trigger: 'blur' }],
  repair_type: [{ required: true, message: '请输入报修类型', trigger: 'blur' }],
  repair_content: [{ required: true, message: '请输入报修内容', trigger: 'blur' }],
  urgency: [{ required: true, message: '请输入紧急程度', trigger: 'blur' }],
  report_time: [{ required: true, message: '请输入报修时间', trigger: 'blur' }],
  repair_status: [{ required: true, message: '请输入工单状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  metadataStore.getCategoryTree('lc_dorm_repair_repair_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      repair_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      repair_typeOptions.value = data || [];
    }
  });
  urgencyOptions.value = [{"id":"一般","label":"一般","name":"一般"},{"id":"紧急","label":"紧急","name":"紧急"},{"id":"特急","label":"特急","name":"特急"}];
  repair_statusOptions.value = [{"id":"待受理","label":"待受理","name":"待受理"},{"id":"已派工","label":"已派工","name":"已派工"},{"id":"维修中","label":"维修中","name":"维修中"},{"id":"待验收","label":"待验收","name":"待验收"},{"id":"已完成","label":"已完成","name":"已完成"},{"id":"已取消","label":"已取消","name":"已取消"}];
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      if (row.scene_photo && typeof row.scene_photo === 'string') {
        try { row.scene_photo = safeJsonParse(row.scene_photo); } catch (e) { row.scene_photo = []; }
      } else if (!row.scene_photo) {
        row.scene_photo = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        if (Array.isArray(postData.scene_photo)) {
          postData.scene_photo = JSON.stringify(postData.scene_photo);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

const getUploadAction = (tName) => {
  return `/lowCode/file/upload/${tName}`;
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_image_upload = resolveComponent("image-upload");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form,
          rules: rules,
          ref_key: "formRef",
          ref: formRef,
          "label-width": "160px",
          class: "lc-table-form",
          disabled: isReadOnly.value
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tabs, {
              modelValue: activeTabName.value,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((activeTabName).value = $event)),
              "tab-position": "top"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "内容详情",
                  name: "detail"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报修单号",
                              prop: "repair_no"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.repair_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.repair_no,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.repair_no) = $event)),
                                      placeholder: "请输入报修单号"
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
                              label: "报修人",
                              prop: "reporter"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.reporter), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.reporter,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.reporter) = $event)),
                                      placeholder: "请输入报修人"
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
                              label: "联系电话",
                              prop: "contact_phone"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(form.contact_phone), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.contact_phone,
                                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.contact_phone) = $event)),
                                      placeholder: "请输入联系电话"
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
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(form.building_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.building_name,
                                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.building_name) = $event)),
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
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.room_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.room_no,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.room_no) = $event)),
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
                              label: "报修类型",
                              prop: "repair_type"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(getLabel(repair_typeOptions.value, form.repair_type)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.repair_type,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.repair_type) = $event)),
                                      placeholder: "请选择报修类型",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(repair_typeOptions.value, (item) => {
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
                              label: "报修内容",
                              prop: "repair_content"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString(form.repair_content), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.repair_content,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.repair_content) = $event)),
                                      rows: 3,
                                      placeholder: "请输入报修内容"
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
                                  modelValue: form.scene_photo,
                                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.scene_photo) = $event)),
                                  action: getUploadAction('lc_dorm_repair'),
                                  disabled: isReadOnly.value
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
                              label: "紧急程度",
                              prop: "urgency"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(getLabel(urgencyOptions.value, form.urgency)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.urgency,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.urgency) = $event)),
                                      placeholder: "请选择紧急程度",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(urgencyOptions.value, (item) => {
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
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报修时间",
                              prop: "report_time"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.report_time), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.report_time,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.report_time) = $event)),
                                      type: "datetime",
                                      "value-format": "YYYY-MM-DD HH:mm:ss",
                                      placeholder: "选择日期时间",
                                      style: {"width":"100%"}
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
                              label: "期望上门时间",
                              prop: "expect_time"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.expect_time), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.expect_time,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.expect_time) = $event)),
                                      type: "datetime",
                                      "value-format": "YYYY-MM-DD HH:mm:ss",
                                      placeholder: "选择日期时间",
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
                              label: "维修工",
                              prop: "repairman"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.repairman,
                                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.repairman) = $event)),
                                  "table-name": "lc_dorm_repair",
                                  "column-name": "repairman",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择维修工",
                                  disabled: isReadOnly.value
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
                              label: "工单状态",
                              prop: "repair_status"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(repair_statusOptions.value, form.repair_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.repair_status,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.repair_status) = $event)),
                                      placeholder: "请选择工单状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(repair_statusOptions.value, (item) => {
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
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "处理时限",
                              prop: "deal_deadline"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(form.deal_deadline), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.deal_deadline,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.deal_deadline) = $event)),
                                      type: "datetime",
                                      "value-format": "YYYY-MM-DD HH:mm:ss",
                                      placeholder: "选择日期时间",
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
                              label: "维修评价",
                              prop: "eval_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.eval_rel,
                                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.eval_rel) = $event)),
                                  "table-name": "lc_dorm_repair",
                                  "column-name": "eval_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择维修评价",
                                  disabled: isReadOnly.value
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
                }),
                createVNode(_component_el_tab_pane, {
                  label: "维修派工",
                  name: "task_rel"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "维修派工",
                              prop: "task_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.task_rel,
                                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.task_rel) = $event)),
                                  "table-name": "lc_dorm_repair",
                                  "column-name": "task_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择维修派工",
                                  disabled: isReadOnly.value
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
                }),
                createVNode(_component_el_tab_pane, {
                  label: "维修材料",
                  name: "material_rel"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "维修材料",
                              prop: "material_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.material_rel,
                                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.material_rel) = $event)),
                                  "table-name": "lc_dorm_repair",
                                  "column-name": "material_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择维修材料",
                                  disabled: isReadOnly.value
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
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_16, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e1ab43df"]]);

export { Page, Page as default };
