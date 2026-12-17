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
const _hoisted_8 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = {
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


useMetadataStore();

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
const modelId = ref('372633778956406784');
const tableName = ref('lc_dorm_repair_task');
ref(sessionStorage.getItem('App-Id'));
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



const deal_typeOptions = ref([]);
const task_resultOptions = ref([]);
const task_statusOptions = ref([]);

const form = reactive({
  task_no: undefined,
  repairman: undefined,
  repair_phone: undefined,
  dispatch_time: undefined,
  arrive_time: undefined,
  repair_content: undefined,
  fault_reason: undefined,
  deal_type: undefined,
  finish_time: undefined,
  work_hours: undefined,
  task_result: undefined,
  task_status: undefined,
  repair_rel: undefined,
});

const rules = reactive({
  task_no: [{ required: true, message: '请输入派工单号', trigger: 'blur' }],
  repairman: [{ required: true, message: '请输入维修工', trigger: 'blur' }],
  dispatch_time: [{ required: true, message: '请输入派工时间', trigger: 'blur' }],
  task_status: [{ required: true, message: '请输入派工状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  deal_typeOptions.value = [{"id":"现场修复","label":"现场修复","name":"现场修复"},{"id":"更换配件","label":"更换配件","name":"更换配件"},{"id":"外委维修","label":"外委维修","name":"外委维修"},{"id":"转改造","label":"转改造","name":"转改造"}];
  task_resultOptions.value = [{"id":"已修复","label":"已修复","name":"已修复"},{"id":"待配件","label":"待配件","name":"待配件"},{"id":"需外委","label":"需外委","name":"需外委"},{"id":"无法修复","label":"无法修复","name":"无法修复"}];
  task_statusOptions.value = [{"id":"待接单","label":"待接单","name":"待接单"},{"id":"已接单","label":"已接单","name":"已接单"},{"id":"维修中","label":"维修中","name":"维修中"},{"id":"已完成","label":"已完成","name":"已完成"}];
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

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_row = resolveComponent("el-row");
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
            createVNode(_component_el_row, { gutter: 0 }, {
              default: withCtx(() => [
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "派工单号",
                      prop: "task_no"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.task_no), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.task_no,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.task_no) = $event)),
                              placeholder: "请输入派工单号"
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
                          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.repairman) = $event)),
                          "table-name": "lc_dorm_repair_task",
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
                      label: "联系电话",
                      prop: "repair_phone"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.repair_phone), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.repair_phone,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.repair_phone) = $event)),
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
                      label: "派工时间",
                      prop: "dispatch_time"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(form.dispatch_time), 1))
                          : (openBlock(), createBlock(_component_el_date_picker, {
                              key: 1,
                              modelValue: form.dispatch_time,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.dispatch_time) = $event)),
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
                      label: "上门时间",
                      prop: "arrive_time"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(form.arrive_time), 1))
                          : (openBlock(), createBlock(_component_el_date_picker, {
                              key: 1,
                              modelValue: form.arrive_time,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.arrive_time) = $event)),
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
                      label: "维修内容",
                      prop: "repair_content"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_8, toDisplayString(form.repair_content), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              type: "textarea",
                              modelValue: form.repair_content,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.repair_content) = $event)),
                              rows: 3,
                              placeholder: "请输入维修内容"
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
                      label: "故障原因",
                      prop: "fault_reason"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.fault_reason), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.fault_reason,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.fault_reason) = $event)),
                              placeholder: "请输入故障原因"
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
                      label: "处理方式",
                      prop: "deal_type"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(getLabel(deal_typeOptions.value, form.deal_type)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.deal_type,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.deal_type) = $event)),
                              placeholder: "请选择处理方式",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(deal_typeOptions.value, (item) => {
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
                      label: "完成时间",
                      prop: "finish_time"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.finish_time), 1))
                          : (openBlock(), createBlock(_component_el_date_picker, {
                              key: 1,
                              modelValue: form.finish_time,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.finish_time) = $event)),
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
                      label: "维修工时",
                      prop: "work_hours"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.work_hours), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.work_hours,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.work_hours) = $event)),
                              placeholder: "请输入维修工时"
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
                      label: "维修结果",
                      prop: "task_result"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(getLabel(task_resultOptions.value, form.task_result)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.task_result,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.task_result) = $event)),
                              placeholder: "请选择维修结果",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(task_resultOptions.value, (item) => {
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
                      label: "派工状态",
                      prop: "task_status"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(task_statusOptions.value, form.task_status)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.task_status,
                              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.task_status) = $event)),
                              placeholder: "请选择派工状态",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(task_statusOptions.value, (item) => {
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
                      label: "所属工单",
                      prop: "repair_rel"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_RelatedField, {
                          modelValue: form.repair_rel,
                          "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.repair_rel) = $event)),
                          "table-name": "lc_dorm_repair_task",
                          "column-name": "repair_rel",
                          "dialog-type": "select",
                          "show-type": "title",
                          placeholder: "请选择所属工单",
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
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_15, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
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
                    default: withCtx(() => [...(_cache[13] || (_cache[13] = [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bd2f0280"]]);

export { Page, Page as default };
