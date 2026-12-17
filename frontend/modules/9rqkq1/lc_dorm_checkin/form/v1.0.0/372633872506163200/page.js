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
const _hoisted_14 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_18 = {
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
const modelId = ref('372633678368608256');
const tableName = ref('lc_dorm_checkin');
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

const genderOptions = ref([]);
const collegeOptions = ref([]);
const gradeOptions = ref([]);
const apply_typeOptions = ref([]);
const expect_room_typeOptions = ref([]);
const check_statusOptions = ref([]);
const apply_statusOptions = ref([]);

const form = reactive({
  apply_no: undefined,
  student_name: undefined,
  student_no: undefined,
  student_user: undefined,
  gender: undefined,
  college: undefined,
  grade: undefined,
  contact_phone: undefined,
  apply_type: undefined,
  apply_date: undefined,
  expect_room_type: undefined,
  special_need: undefined,
  check_status: undefined,
  apply_status: undefined,
  remark: undefined,
  alloc_rel: undefined,
  expect_building_rel: undefined,
});

const rules = reactive({
  apply_no: [{ required: true, message: '请输入申请单号', trigger: 'blur' }],
  student_name: [{ required: true, message: '请输入学生姓名', trigger: 'blur' }],
  student_no: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  college: [{ required: true, message: '请输入所属学院', trigger: 'blur' }],
  apply_type: [{ required: true, message: '请输入申请类型', trigger: 'blur' }],
  apply_date: [{ required: true, message: '请输入申请日期', trigger: 'blur' }],
  check_status: [{ required: true, message: '请输入审核状态', trigger: 'blur' }],
  apply_status: [{ required: true, message: '请输入申请状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  genderOptions.value = [{"id":"男","label":"男","name":"男"},{"id":"女","label":"女","name":"女"}];
  metadataStore.getCategoryTree('lc_dorm_checkin_college', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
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
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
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
                              label: "申请单号",
                              prop: "apply_no"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.apply_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.apply_no,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.apply_no) = $event)),
                                      placeholder: "请输入申请单号"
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
                              label: "学生姓名",
                              prop: "student_name"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.student_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.student_name,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.student_name) = $event)),
                                      placeholder: "请输入学生姓名"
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
                              label: "学号",
                              prop: "student_no"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(form.student_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.student_no,
                                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.student_no) = $event)),
                                      placeholder: "请输入学号"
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
                              label: "学生账号",
                              prop: "student_user"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.student_user,
                                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.student_user) = $event)),
                                  "table-name": "lc_dorm_checkin",
                                  "column-name": "student_user",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择学生账号",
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
                              label: "性别",
                              prop: "gender"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(getLabel(genderOptions.value, form.gender)), 1))
                                  : (openBlock(), createBlock(_component_el_radio_group, {
                                      key: 1,
                                      modelValue: form.gender,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.gender) = $event))
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(genderOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_radio, {
                                            key: item.id,
                                            label: item.id
                                          }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(item.label), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["label"]))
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
                              label: "所属学院",
                              prop: "college"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(getLabel(collegeOptions.value, form.college)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.college,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.college) = $event)),
                                      placeholder: "请选择所属学院",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(collegeOptions.value, (item) => {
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
                              label: "年级",
                              prop: "grade"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(getLabel(gradeOptions.value, form.grade)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.grade,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.grade) = $event)),
                                      placeholder: "请选择年级",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(gradeOptions.value, (item) => {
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
                              label: "联系电话",
                              prop: "contact_phone"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.contact_phone), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.contact_phone,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.contact_phone) = $event)),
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
                              label: "申请类型",
                              prop: "apply_type"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(getLabel(apply_typeOptions.value, form.apply_type)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.apply_type,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.apply_type) = $event)),
                                      placeholder: "请选择申请类型",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(apply_typeOptions.value, (item) => {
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
                              label: "申请日期",
                              prop: "apply_date"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.apply_date), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.apply_date,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.apply_date) = $event)),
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
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "期望房型",
                              prop: "expect_room_type"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(getLabel(expect_room_typeOptions.value, form.expect_room_type)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.expect_room_type,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.expect_room_type) = $event)),
                                      placeholder: "请选择期望房型",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(expect_room_typeOptions.value, (item) => {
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
                              label: "特殊需求",
                              prop: "special_need"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_14, toDisplayString(form.special_need), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.special_need,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.special_need) = $event)),
                                      rows: 3,
                                      placeholder: "请输入特殊需求"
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
                              label: "审核状态",
                              prop: "check_status"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(getLabel(check_statusOptions.value, form.check_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.check_status,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.check_status) = $event)),
                                      placeholder: "请选择审核状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(check_statusOptions.value, (item) => {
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
                              label: "申请状态",
                              prop: "apply_status"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(getLabel(apply_statusOptions.value, form.apply_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.apply_status,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.apply_status) = $event)),
                                      placeholder: "请选择申请状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(apply_statusOptions.value, (item) => {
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
                              label: "备注",
                              prop: "remark"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_17, toDisplayString(form.remark), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.remark,
                                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.remark) = $event)),
                                      rows: 3,
                                      placeholder: "请输入备注"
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
                              label: "期望楼栋",
                              prop: "expect_building_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.expect_building_rel,
                                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.expect_building_rel) = $event)),
                                  "table-name": "lc_dorm_checkin",
                                  "column-name": "expect_building_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择期望楼栋",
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
                  label: "住宿分配",
                  name: "alloc_rel"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "住宿分配",
                              prop: "alloc_rel"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.alloc_rel,
                                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.alloc_rel) = $event)),
                                  "table-name": "lc_dorm_checkin",
                                  "column-name": "alloc_rel",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择住宿分配",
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
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-488e6bc7"]]);

export { Page, Page as default };
