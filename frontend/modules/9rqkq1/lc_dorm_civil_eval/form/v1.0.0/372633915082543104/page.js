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
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_17 = {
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
const modelId = ref('372633756718206976');
const tableName = ref('lc_dorm_civil_eval');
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



const eval_resultOptions = ref([]);
const publish_statusOptions = ref([]);

const form = reactive({
  eval_name: undefined,
  eval_batch: undefined,
  building_name: undefined,
  room_no: undefined,
  eval_month: undefined,
  hygiene_score: undefined,
  discipline_score: undefined,
  culture_score: undefined,
  total_score: undefined,
  building_rank: undefined,
  eval_result: undefined,
  publish_status: undefined,
  eval_note: undefined,
});

const rules = reactive({
  eval_name: [{ required: true, message: '请输入评比名称', trigger: 'blur' }],
  eval_batch: [{ required: true, message: '请输入评比批次', trigger: 'blur' }],
  building_name: [{ required: true, message: '请输入楼栋名称', trigger: 'blur' }],
  room_no: [{ required: true, message: '请输入房间号', trigger: 'blur' }],
  eval_month: [{ required: true, message: '请输入评比月份', trigger: 'blur' }],
  eval_result: [{ required: true, message: '请输入评比结果', trigger: 'blur' }],
  publish_status: [{ required: true, message: '请输入公示状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  eval_resultOptions.value = [{"id":"文明寝室","label":"文明寝室","name":"文明寝室"},{"id":"标兵寝室","label":"标兵寝室","name":"标兵寝室"},{"id":"不达标","label":"不达标","name":"不达标"}];
  publish_statusOptions.value = [{"id":"待公示","label":"待公示","name":"待公示"},{"id":"已公示","label":"已公示","name":"已公示"},{"id":"已归档","label":"已归档","name":"已归档"}];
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
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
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
                      label: "评比名称",
                      prop: "eval_name"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.eval_name), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.eval_name,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.eval_name) = $event)),
                              placeholder: "请输入评比名称"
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
                      label: "评比批次",
                      prop: "eval_batch"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.eval_batch), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.eval_batch,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.eval_batch) = $event)),
                              placeholder: "请输入评比批次"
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
                          ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(form.building_name), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.building_name,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.building_name) = $event)),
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
                          ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(form.room_no), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.room_no,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.room_no) = $event)),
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
                      label: "评比月份",
                      prop: "eval_month"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.eval_month), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.eval_month,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.eval_month) = $event)),
                              placeholder: "请输入评比月份"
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
                      label: "卫生得分",
                      prop: "hygiene_score"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.hygiene_score), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.hygiene_score,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.hygiene_score) = $event)),
                              placeholder: "请输入卫生得分"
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
                      label: "纪律得分",
                      prop: "discipline_score"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.discipline_score), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.discipline_score,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.discipline_score) = $event)),
                              placeholder: "请输入纪律得分"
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
                      label: "文化建设得分",
                      prop: "culture_score"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.culture_score), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.culture_score,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.culture_score) = $event)),
                              placeholder: "请输入文化建设得分"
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
                      label: "综合得分",
                      prop: "total_score"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.total_score), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.total_score,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.total_score) = $event)),
                              placeholder: "请输入综合得分"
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
                      label: "楼栋排名",
                      prop: "building_rank"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.building_rank), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.building_rank,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.building_rank) = $event)),
                              placeholder: "请输入楼栋排名"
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
                      label: "评比结果",
                      prop: "eval_result"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(eval_resultOptions.value, form.eval_result)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.eval_result,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.eval_result) = $event)),
                              placeholder: "请选择评比结果",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(eval_resultOptions.value, (item) => {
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
                      label: "公示状态",
                      prop: "publish_status"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(getLabel(publish_statusOptions.value, form.publish_status)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.publish_status,
                              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.publish_status) = $event)),
                              placeholder: "请选择公示状态",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(publish_statusOptions.value, (item) => {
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
                      label: "评比说明",
                      prop: "eval_note"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_16, toDisplayString(form.eval_note), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              type: "textarea",
                              modelValue: form.eval_note,
                              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.eval_note) = $event)),
                              rows: 3,
                              placeholder: "请输入评比说明"
                            }, null, 8, ["modelValue"]))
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
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-dc8bef12"]]);

export { Page, Page as default };
