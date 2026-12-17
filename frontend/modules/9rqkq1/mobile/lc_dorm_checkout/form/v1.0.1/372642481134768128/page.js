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
const modelId = '372633679656259584';
const tableName = 'lc_dorm_checkout';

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

const metadataStore = useMetadataStore();
const submitLoading = ref(false);
const appId = sessionStorage.getItem('App-Id');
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

const collegeOptions = ref([]);
const showcollegePicker = ref(false);
const checkout_typeOptions = ref([]);
const showcheckout_typePicker = ref(false);
const showcheckout_datePicker = ref(false);
const checkout_statusOptions = ref([]);
const showcheckout_statusPicker = ref(false);

const form = reactive({
  checkout_no: undefined,
  student_name: undefined,
  student_no: undefined,
  college: undefined,
  room_info: undefined,
  bed_no: undefined,
  checkout_type: undefined,
  checkout_date: undefined,
  furniture_ok: undefined,
  key_return: undefined,
  utility_clear: undefined,
  hygiene_ok: undefined,
  deposit_refund: undefined,
  check_photo: [],
  handler: undefined,
  checkout_status: undefined,
  remark: undefined,
  alloc_rel: undefined,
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
  collegeOptions.value = [{"id":"计算机学院","label":"计算机学院","name":"计算机学院"},{"id":"机械工程学院","label":"机械工程学院","name":"机械工程学院"},{"id":"外国语学院","label":"外国语学院","name":"外国语学院"},{"id":"经济管理学院","label":"经济管理学院","name":"经济管理学院"},{"id":"艺术学院","label":"艺术学院","name":"艺术学院"},{"id":"土木工程学院","label":"土木工程学院","name":"土木工程学院"}];
  promises.push(metadataStore.getCategoryTree('lc_dorm_checkout_checkout_type', appId).then(data => {
    checkout_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
  }));
  checkout_statusOptions.value = [{"id":"待验收","label":"待验收","name":"待验收"},{"id":"待审批","label":"待审批","name":"待审批"},{"id":"已退宿","label":"已退宿","name":"已退宿"},{"id":"已取消","label":"已取消","name":"已取消"}];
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
    const check_photoFiles = parseFiles(row.check_photo);
    for (const f of check_photoFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.isImage = true;
      f.status = 'done';
    }
    row.check_photo = check_photoFiles;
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
    if (Array.isArray(postData.check_photo)) {
      postData.check_photo = postData.check_photo.map(f => f.id || f).filter(Boolean).join(',');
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

const onClickPreview = async (file) => {
  let url = file.url || getPreviewUrl(file);
  previewImages.value = [url];
  showPreview.value = true;
};

const getPreviewUrl = (file) => {
  if (!file) return '';
  const id = file.id || (typeof file === 'string' ? file : null);
  if (file.url && file.url.startsWith('http')) return file.url;
  let url = file.url || (id ? `/lowCode/file/preview?id=${id}` : '');
  if (url.startsWith('/')) {
    url = ((window.__HC_BASE_API__ || '') || '') + url;
  }
  return url;
};

const onAfterRead = async (file, columnName, isImageField) => {
  const files = Array.isArray(file) ? file : [file];
  for (const f of files) {
    f.status = 'uploading';
    f.message = '上传中...';
    const formData = new FormData();
    formData.append('file', f.file);
    try {
      const res = await request({
        url: `/lowCode/file/upload/${tableName}`,
        method: 'post',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.code === 200) {
        const serverFile = res.data;
        if (serverFile.id) {
          serverFile.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + serverFile.id;
        }
        Object.assign(f, serverFile);
        if (isImageField) {
          f.isImage = true;
        }
        f.status = 'done';
      } else {
        f.status = 'failed';
        f.message = res.msg || '上传失败';
      }
    } catch (error) {
      f.status = 'failed';
      f.message = '上传出错';
    }
  }
};

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_switch = resolveComponent("van-switch");
  const _component_van_uploader = resolveComponent("van-uploader");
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
              default: withCtx(() => [...(_cache[34] || (_cache[34] = [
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
      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((refreshing).value = $event)),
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
                  modelValue: form.checkout_no,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.checkout_no) = $event)),
                  label: "退宿单号",
                  placeholder: "请输入退宿单号",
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
                  readonly: "",
                  "is-link": "",
                  label: "所属学院",
                  "model-value": getLabel(collegeOptions.value, form.college),
                  placeholder: "请选择所属学院",
                  onClick: _cache[3] || (_cache[3] = $event => (!isReadOnly.value && (showcollegePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcollegePicker.value,
                  "onUpdate:show": _cache[6] || (_cache[6] = $event => ((showcollegePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: collegeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[4] || (_cache[4] = (val) => { form.college = val.selectedValues[0]; showcollegePicker.value = false; }),
                      onCancel: _cache[5] || (_cache[5] = $event => (showcollegePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.room_info,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.room_info) = $event)),
                  label: "楼栋房间",
                  placeholder: "请输入楼栋房间",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.bed_no,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.bed_no) = $event)),
                  label: "床位编号",
                  placeholder: "请输入床位编号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "退宿类型",
                  "model-value": getLabel(checkout_typeOptions.value, form.checkout_type),
                  placeholder: "请选择退宿类型",
                  onClick: _cache[9] || (_cache[9] = $event => (!isReadOnly.value && (showcheckout_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheckout_typePicker.value,
                  "onUpdate:show": _cache[12] || (_cache[12] = $event => ((showcheckout_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: checkout_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[10] || (_cache[10] = (val) => { form.checkout_type = val.selectedValues[0]; showcheckout_typePicker.value = false; }),
                      onCancel: _cache[11] || (_cache[11] = $event => (showcheckout_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "退宿日期",
                  "model-value": form.checkout_date,
                  placeholder: "请选择退宿日期",
                  onClick: _cache[13] || (_cache[13] = $event => (!isReadOnly.value && (showcheckout_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheckout_datePicker.value,
                  "onUpdate:show": _cache[16] || (_cache[16] = $event => ((showcheckout_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.checkout_date ? String(form.checkout_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[14] || (_cache[14] = (val) => { form.checkout_date = val.selectedValues.join('-'); showcheckout_datePicker.value = false; }),
                      onCancel: _cache[15] || (_cache[15] = $event => (showcheckout_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "家具完好",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.furniture_ok,
                      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.furniture_ok) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "钥匙归还",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.key_return,
                      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.key_return) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "水电结清",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.utility_clear,
                      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((form.utility_clear) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "卫生达标",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.hygiene_ok,
                      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((form.hygiene_ok) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.deposit_refund,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((form.deposit_refund) = $event)),
                  label: "押金退还",
                  placeholder: "请输入押金退还",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "验收照片"
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_uploader, {
                      modelValue: form.check_photo,
                      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((form.check_photo) = $event)),
                      accept: "image/*",
                      "upload-icon": "photograph",
                      disabled: isReadOnly.value,
                      deletable: !isReadOnly.value,
                      multiple: "",
                      "max-count": 9,
                      "after-read": (file) => onAfterRead(file, 'check_photo', true),
                      onClickPreview: _cache[23] || (_cache[23] = (file) => onClickPreview(file)),
                      "preview-full-image": false
                    }, null, 8, ["modelValue", "disabled", "deletable", "after-read"])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.handler,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((form.handler) = $event)),
                  label: "经办人",
                  placeholder: "请输入经办人",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "退宿状态",
                  "model-value": getLabel(checkout_statusOptions.value, form.checkout_status),
                  placeholder: "请选择退宿状态",
                  onClick: _cache[25] || (_cache[25] = $event => (!isReadOnly.value && (showcheckout_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheckout_statusPicker.value,
                  "onUpdate:show": _cache[28] || (_cache[28] = $event => ((showcheckout_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: checkout_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[26] || (_cache[26] = (val) => { form.checkout_status = val.selectedValues[0]; showcheckout_statusPicker.value = false; }),
                      onCancel: _cache[27] || (_cache[27] = $event => (showcheckout_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.remark,
                  "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((form.remark) = $event)),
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
                  "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((form.alloc_rel) = $event)),
                  label: "关联住宿",
                  placeholder: "请输入关联住宿",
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
                    default: withCtx(() => [...(_cache[35] || (_cache[35] = [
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
      "onUpdate:show": _cache[32] || (_cache[32] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[33] || (_cache[33] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-28896ff6"]]);

export { Page, Page as default };
