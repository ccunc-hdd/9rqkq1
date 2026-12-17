const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRouter, useRoute  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-form-container form-double-bg" };
const _hoisted_2 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '372633678368608256';
const tableName = 'lc_dorm_checkin';

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined }
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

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


const props = __props;

const router = useRouter();
const route = useRoute();
const emit = __emit;

const currentMode = computed(() => props.mode || route.query?.mode || 'add');
const currentId = computed(() => props.id || route.query?.id);
const isReadOnly = computed(() => ['view', 'audit'].includes(currentMode.value));
const modeText = computed(() => {
  const map = { add: '新增', edit: '修改', view: '详情', audit: '审核' };
  return map[currentMode.value] || '表单';
});

useMetadataStore();
const submitLoading = ref(false);
sessionStorage.getItem('App-Id');
// 默认无权，权限加载完成后再显示提交按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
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
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isReadOnly.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});
const refreshing = ref(false);
const showPreview = ref(false);
const previewImages = ref([]);
const errorVisible = ref(false);
const errorMsg = ref('');

const genderOptions = ref([]);
const showgenderPicker = ref(false);
const collegeOptions = ref([]);
const showcollegePicker = ref(false);
const gradeOptions = ref([]);
const showgradePicker = ref(false);
const apply_typeOptions = ref([]);
const showapply_typePicker = ref(false);
const showapply_datePicker = ref(false);
const expect_room_typeOptions = ref([]);
const showexpect_room_typePicker = ref(false);
const check_statusOptions = ref([]);
const showcheck_statusPicker = ref(false);
const apply_statusOptions = ref([]);
const showapply_statusPicker = ref(false);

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

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    loadDetail();
  }
});

const loadOptions = async () => {
  const promises = [];
  genderOptions.value = [{"id":"男","label":"男","name":"男"},{"id":"女","label":"女","name":"女"}];
  collegeOptions.value = [{"id":"计算机学院","label":"计算机学院","name":"计算机学院"},{"id":"机械工程学院","label":"机械工程学院","name":"机械工程学院"},{"id":"外国语学院","label":"外国语学院","name":"外国语学院"},{"id":"经济管理学院","label":"经济管理学院","name":"经济管理学院"},{"id":"艺术学院","label":"艺术学院","name":"艺术学院"},{"id":"土木工程学院","label":"土木工程学院","name":"土木工程学院"}];
  gradeOptions.value = [{"id":"2023级","label":"2023级","name":"2023级"},{"id":"2024级","label":"2024级","name":"2024级"},{"id":"2025级","label":"2025级","name":"2025级"},{"id":"2026级","label":"2026级","name":"2026级"}];
  apply_typeOptions.value = [{"id":"新生入住","label":"新生入住","name":"新生入住"},{"id":"返校入住","label":"返校入住","name":"返校入住"},{"id":"调宿后入住","label":"调宿后入住","name":"调宿后入住"}];
  expect_room_typeOptions.value = [{"id":"四人间","label":"四人间","name":"四人间"},{"id":"六人间","label":"六人间","name":"六人间"},{"id":"八人间","label":"八人间","name":"八人间"},{"id":"套间","label":"套间","name":"套间"}];
  check_statusOptions.value = [{"id":"待初审","label":"待初审","name":"待初审"},{"id":"待复审","label":"待复审","name":"待复审"},{"id":"已批准","label":"已批准","name":"已批准"},{"id":"已退回","label":"已退回","name":"已退回"}];
  apply_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"已提交","label":"已提交","name":"已提交"},{"id":"已分配","label":"已分配","name":"已分配"},{"id":"已完成","label":"已完成","name":"已完成"}];
  await Promise.all(promises);
};

const onRefresh = async () => {
  await loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    await loadDetail();
  }
  refreshing.value = false;
  // `showToast` handled correctly internally by project framework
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

const parseFiles = (val) => {
  if (!val) return [];
  let list = [];
  if (typeof val === 'string') {
    if (val.startsWith('[')) {
      try { list = safeJsonParse(val); } catch (e) { list = []; }
    } else {
      list = val.split(',').filter(Boolean).map(i => ({ id: i }));
    }
  } else {
    list = Array.isArray(val) ? val : [val];
  }
  return list.map(i => {
    const obj = typeof i === 'object' ? { ...i } : { id: i };
    return obj;
  });
};

const loadDetail = async () => {
  const res = await request({ url: `/lowCode/data/${tableName}/${currentId.value}`, method: 'get' });
  if (res.code === 200 && res.data) {
    const row = res.data;
    const attachmentFiles = parseFiles(row.attachment);
    for (const f of attachmentFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.attachment = attachmentFiles;
    Object.assign(form, row);
  }
};

const onSubmit = async () => {
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    vant.showToast(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  submitLoading.value = true;
  try {
    const isEdit = currentMode.value === 'edit';
    const postData = reactive({ ...form });
    if (Array.isArray(postData.attachment)) {
      postData.attachment = postData.attachment.map(f => f.id || f).filter(Boolean).join(',');
    }
    const res = await request({
      url: isEdit ? `/lowCode/data/${tableName}/${currentId.value}` : `/lowCode/data/${tableName}`,
      method: isEdit ? 'put' : 'post',
      data: postData
    });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('保存成功');
      emit('success');
      if (!props.mode) router.back();
    }
  } catch (error) {
    console.error(error);
    errorMsg.value = error.message || '保存失败';
    errorVisible.value = true;
  } finally {
    submitLoading.value = false;
  }
};

const onBack = () => {
  if (props.mode) emit('cancel');
  else router.back();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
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
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: modeText.value,
      "left-arrow": "",
      onClickLeft: onBack
    }, {
      right: withCtx(() => [
        (currentMode.value === 'view' && modelPerm.canEdit === 1)
          ? (openBlock(), createBlock(_component_van_button, {
              key: 0,
              size: "small",
              type: "primary",
              plain: "",
              onClick: handleEdit
            }, {
              default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                createTextVNode("编辑", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["title"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh,
      style: {"min-height":"calc(100vh - 46px)"}
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          onSubmit: onSubmit,
          class: "custom-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.apply_no,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.apply_no) = $event)),
                  label: "申请单号",
                  placeholder: "请输入申请单号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.student_name,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.student_name) = $event)),
                  label: "学生姓名",
                  placeholder: "请输入学生姓名",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.student_no,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.student_no) = $event)),
                  label: "学号",
                  placeholder: "请输入学号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.student_user,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.student_user) = $event)),
                  label: "学生账号",
                  placeholder: "请输入学生账号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "性别",
                  "model-value": getLabel(genderOptions.value, form.gender),
                  placeholder: "请选择性别",
                  onClick: _cache[4] || (_cache[4] = $event => (!isReadOnly.value && (showgenderPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showgenderPicker.value,
                  "onUpdate:show": _cache[7] || (_cache[7] = $event => ((showgenderPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: genderOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[5] || (_cache[5] = (val) => { form.gender = val.selectedValues[0]; showgenderPicker.value = false; }),
                      onCancel: _cache[6] || (_cache[6] = $event => (showgenderPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "所属学院",
                  "model-value": getLabel(collegeOptions.value, form.college),
                  placeholder: "请选择所属学院",
                  onClick: _cache[8] || (_cache[8] = $event => (!isReadOnly.value && (showcollegePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcollegePicker.value,
                  "onUpdate:show": _cache[11] || (_cache[11] = $event => ((showcollegePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: collegeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[9] || (_cache[9] = (val) => { form.college = val.selectedValues[0]; showcollegePicker.value = false; }),
                      onCancel: _cache[10] || (_cache[10] = $event => (showcollegePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "年级",
                  "model-value": getLabel(gradeOptions.value, form.grade),
                  placeholder: "请选择年级",
                  onClick: _cache[12] || (_cache[12] = $event => (!isReadOnly.value && (showgradePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showgradePicker.value,
                  "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showgradePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: gradeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[13] || (_cache[13] = (val) => { form.grade = val.selectedValues[0]; showgradePicker.value = false; }),
                      onCancel: _cache[14] || (_cache[14] = $event => (showgradePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.contact_phone,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.contact_phone) = $event)),
                  label: "联系电话",
                  placeholder: "请输入联系电话",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "申请类型",
                  "model-value": getLabel(apply_typeOptions.value, form.apply_type),
                  placeholder: "请选择申请类型",
                  onClick: _cache[17] || (_cache[17] = $event => (!isReadOnly.value && (showapply_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showapply_typePicker.value,
                  "onUpdate:show": _cache[20] || (_cache[20] = $event => ((showapply_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: apply_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[18] || (_cache[18] = (val) => { form.apply_type = val.selectedValues[0]; showapply_typePicker.value = false; }),
                      onCancel: _cache[19] || (_cache[19] = $event => (showapply_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "申请日期",
                  "model-value": form.apply_date,
                  placeholder: "请选择申请日期",
                  onClick: _cache[21] || (_cache[21] = $event => (!isReadOnly.value && (showapply_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showapply_datePicker.value,
                  "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showapply_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.apply_date ? String(form.apply_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[22] || (_cache[22] = (val) => { form.apply_date = val.selectedValues.join('-'); showapply_datePicker.value = false; }),
                      onCancel: _cache[23] || (_cache[23] = $event => (showapply_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "期望房型",
                  "model-value": getLabel(expect_room_typeOptions.value, form.expect_room_type),
                  placeholder: "请选择期望房型",
                  onClick: _cache[25] || (_cache[25] = $event => (!isReadOnly.value && (showexpect_room_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showexpect_room_typePicker.value,
                  "onUpdate:show": _cache[28] || (_cache[28] = $event => ((showexpect_room_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: expect_room_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[26] || (_cache[26] = (val) => { form.expect_room_type = val.selectedValues[0]; showexpect_room_typePicker.value = false; }),
                      onCancel: _cache[27] || (_cache[27] = $event => (showexpect_room_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.special_need,
                  "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((form.special_need) = $event)),
                  label: "特殊需求",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入特殊需求",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "审核状态",
                  "model-value": getLabel(check_statusOptions.value, form.check_status),
                  placeholder: "请选择审核状态",
                  onClick: _cache[30] || (_cache[30] = $event => (!isReadOnly.value && (showcheck_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheck_statusPicker.value,
                  "onUpdate:show": _cache[33] || (_cache[33] = $event => ((showcheck_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: check_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[31] || (_cache[31] = (val) => { form.check_status = val.selectedValues[0]; showcheck_statusPicker.value = false; }),
                      onCancel: _cache[32] || (_cache[32] = $event => (showcheck_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "申请状态",
                  "model-value": getLabel(apply_statusOptions.value, form.apply_status),
                  placeholder: "请选择申请状态",
                  onClick: _cache[34] || (_cache[34] = $event => (!isReadOnly.value && (showapply_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showapply_statusPicker.value,
                  "onUpdate:show": _cache[37] || (_cache[37] = $event => ((showapply_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: apply_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[35] || (_cache[35] = (val) => { form.apply_status = val.selectedValues[0]; showapply_statusPicker.value = false; }),
                      onCancel: _cache[36] || (_cache[36] = $event => (showapply_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.remark,
                  "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((form.remark) = $event)),
                  label: "备注",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入备注",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.alloc_rel,
                  "onUpdate:modelValue": _cache[39] || (_cache[39] = $event => ((form.alloc_rel) = $event)),
                  label: "住宿分配",
                  placeholder: "请输入住宿分配",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.expect_building_rel,
                  "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((form.expect_building_rel) = $event)),
                  label: "期望楼栋",
                  placeholder: "请输入期望楼栋",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_2, [
                  createVNode(_component_van_button, {
                    round: "",
                    block: "",
                    type: "primary",
                    "native-type": "submit",
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_van_image_preview, {
      show: showPreview.value,
      "onUpdate:show": _cache[42] || (_cache[42] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[43] || (_cache[43] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fcb24873"]]);

export { Page, Page as default };
