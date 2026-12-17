const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, withDirectives, vModelSelect, createCommentVNode, withKeys, vModelText, withModifiers, createTextVNode  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "fm" };
const _hoisted_2 = { class: "fm-metrics" };
const _hoisted_3 = { class: "fm-metric-value" };
const _hoisted_4 = { class: "fm-metric-label" };
const _hoisted_5 = {
  key: 0,
  class: "fm-picker"
};
const _hoisted_6 = { class: "fm-picker-label" };
const _hoisted_7 = ["value"];
const _hoisted_8 = { class: "fm-filter" };
const _hoisted_9 = ["placeholder"];
const _hoisted_10 = {
  key: 1,
  class: "fm-chips"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "fm-list" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "fm-item-line" };
const _hoisted_15 = { class: "fm-item-title" };
const _hoisted_16 = { class: "fm-item-sub" };
const _hoisted_17 = {
  key: 0,
  class: "fm-empty"
};
const _hoisted_18 = { class: "fm-sheet" };
const _hoisted_19 = { class: "fm-sheet-head" };
const _hoisted_20 = { class: "fm-sheet-title" };
const _hoisted_21 = { class: "fm-sheet-body" };
const _hoisted_22 = { class: "fm-detail-title" };
const _hoisted_23 = { class: "fm-tabs" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { key: 0 };
const _hoisted_26 = {
  key: 0,
  class: "fm-info"
};
const _hoisted_27 = { class: "fm-info-label" };
const _hoisted_28 = { class: "fm-info-value" };
const _hoisted_29 = { class: "fm-sub-label" };
const _hoisted_30 = { class: "fm-sub-value" };
const _hoisted_31 = {
  key: 0,
  class: "fm-empty"
};
const _hoisted_32 = {
  key: 1,
  class: "fm-actions"
};
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "fm-confirm" };
const _hoisted_35 = { class: "fm-confirm-body" };
const _hoisted_36 = { class: "fm-confirm-foot" };
const _hoisted_37 = ["disabled"];
const _hoisted_38 = { class: "fm-sheet" };
const _hoisted_39 = { class: "fm-sheet-head" };
const _hoisted_40 = { class: "fm-sheet-title" };
const _hoisted_41 = { class: "fm-sheet-body" };
const _hoisted_42 = { class: "fm-form-label" };
const _hoisted_43 = { key: 0 };
const _hoisted_44 = ["onUpdate:modelValue"];
const _hoisted_45 = ["value"];
const _hoisted_46 = ["onUpdate:modelValue"];
const _hoisted_47 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_48 = ["disabled"];

// --- Browser Console & Prototype Safeguards ---

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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


const cfg = {"code": "dorm_student_desk", "name": "住宿学生住宿自助工作台", "sub": "学生入住与退宿管理", "table": "lc_dorm_checkin", "fn": 2240, "hint": "搜索申请单号 / 学号", "statusOptions": ["待初审", "待复审", "已批准", "已退回"], "listTitle": "apply_no", "listStatus": "check_status", "listMeta": [{"prop": "apply_type", "label": "申请类型"}, {"prop": "apply_date", "label": "申请日期", "date": true}, {"prop": "expect_room_type", "label": "期望房型"}], "headFields": [{"prop": "apply_no", "label": "申请单号"}, {"prop": "student_no", "label": "学号"}, {"prop": "college_name", "label": "学院"}, {"prop": "apply_date", "label": "申请日期", "date": true}], "metrics": [{"key": "myTotal", "label": "我的申请", "icon": "M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.6H8V12zm0 3.4h8V17H8v-1.6z"}, {"key": "myApproved", "label": "已批准", "icon": "M12 2a10 10 0 100 20 10 10 0 000-20zm-1 14.2l-3.6-3.6 1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6z"}, {"key": "myLiving", "label": "在住床位", "icon": "M4 7h11a4 4 0 014 4v6h-2v-2H4v2H2V7h2zm0 6h13a2 2 0 00-2-2H4v2z"}, {"key": "myPending", "label": "办理中", "icon": "M7 2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm12 8v10H5V10h14z"}], "picker": {"label": "当前学生", "code": "dorm_checkin_student_list", "labelProp": "label", "valueProp": "value", "param": "studentName"}, "tabs": [{"name": "基本信息", "type": "info"}, {"name": "我的住宿", "code": "dorm_student_desk_t1", "columns": [{"prop": "alloc_no", "label": "分配单号"}, {"prop": "building_name", "label": "楼栋"}, {"prop": "room_no", "label": "房间"}, {"prop": "bed_no", "label": "床位"}, {"prop": "checkin_date", "label": "入住日期"}, {"prop": "alloc_status", "label": "状态", "tag": 1}]}], "detailFields": [{"prop": "apply_no", "label": "申请单号"}, {"prop": "student_name", "label": "学生姓名"}, {"prop": "student_no", "label": "学号"}, {"prop": "gender", "label": "性别"}, {"prop": "college_name", "label": "所属学院"}, {"prop": "grade", "label": "年级"}, {"prop": "apply_type", "label": "申请类型"}, {"prop": "apply_date", "label": "申请日期", "date": true}, {"prop": "expect_room_type", "label": "期望房型"}, {"prop": "special_need", "label": "特殊需求"}, {"prop": "check_status", "label": "审核状态"}, {"prop": "apply_status", "label": "申请状态"}], "dialogTitle": "我的入住申请", "form": {"title": "提交入住申请", "fab": "申请住宿", "code": "dorm_student_desk_apply", "fields": [{"prop": "studentName", "label": "学生姓名", "type": "text", "required": true}, {"prop": "studentNo", "label": "学号", "type": "text", "required": true}, {"prop": "gender", "label": "性别", "type": "select", "options": ["男", "女"]}, {"prop": "college", "label": "所属学院", "type": "select", "required": true, "options": ["计算机学院", "机械工程学院", "外国语学院", "经济管理学院", "艺术学院", "土木工程学院"]}, {"prop": "grade", "label": "年级", "type": "select", "options": ["2023级", "2024级", "2025级", "2026级"]}, {"prop": "contactPhone", "label": "联系电话", "type": "text"}, {"prop": "applyType", "label": "申请类型", "type": "select", "required": true, "options": ["新生入住", "返校入住", "调宿后入住"]}, {"prop": "expectRoomType", "label": "期望房型", "type": "select", "options": ["四人间", "六人间", "八人间", "套间"]}, {"prop": "specialNeed", "label": "特殊需求", "type": "textarea"}]}, "actions": [], "statCode": "dorm_student_desk_stat", "listCode": "dorm_student_desk_list"};
const route = useRoute();
const stat = ref({});
const rows = ref([]);
const current = ref(null);
const tabRows = reactive({});
const activeTab = ref(0);
const loading = ref(false);
const detailOpen = ref(false);
const actionAsk = ref(null);
const acting = ref(false);
const formOpen = ref(false);
const form = reactive({});
const query = reactive({ keyword: '', status: '' });
const pickerVal = ref('');
const pickerOptions = ref([]);
const appId = (route.path.match(/^\/app\/([^/]+)/) || [])[1] || '';
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);

function withScope(body) {
  const b = Object.assign({}, body || {});
  if (cfg.picker) b[cfg.picker.param] = pickerVal.value || '';
  return b;
}
async function callService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-App-Id': appId }, body: JSON.stringify(withScope(body))
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '服务调用失败');
  return json.data;
}
function listOf(d) { if (Array.isArray(d)) return d; return (d && (d.rows || d.records)) || []; }
function fmt(v, f) {
  if (v === null || v === undefined || v === '') return '-';
  if (f && f.fmt === 'money') return Number(v).toFixed(2);
  const s = String(v);
  if (f && f.date) return s.length > 10 ? s.slice(0, 10) : s;
  return s;
}
function metricText(v, m) {
  if (v === null || v === undefined || v === '') return '0';
  if (m && m.percent) return Number(v).toFixed(1) + '%';
  if (m && m.hours) return Number(v).toFixed(1);
  return String(v);
}
function statusClassOf(v0) {
  const v = String(v0 || '');
  if (/(已完成|已缴清|已公示|已归档|已确认|已处理|已修复|优秀|良好|合格|已入住|已下发|已退宿|启用|已整改|已核销|已通过|已批准|正常)/.test(v)) return 'ok';
  if (/(不合格|待整改|退回|逾期|超时|异常|欠费|未归|夜不归宿|特急|停用|待配件|无法修复|不达标|超时未离)/.test(v)) return 'danger';
  if (/(待|草稿|维修|预留|部分|处理中|执行中|进行中|一般|紧急)/.test(v)) return 'warn';
  return 'info';
}
function statusClass(row) { return statusClassOf(row && row[cfg.listStatus]); }
function setStatus(s) { query.status = s; reload(); }
async function loadStat() {
  try { const d = await callService(cfg.statCode, {}); stat.value = (listOf(d)[0] || {}); } catch (e) { stat.value = {}; }
}
async function loadList() {
  loading.value = true;
  try { rows.value = listOf(await callService(cfg.listCode, { keyword: query.keyword || '', status: query.status || '' })); }
  catch (e) { rows.value = []; } finally { loading.value = false; }
}
async function loadTabs() {
  if (!current.value) return;
  const params = {}; params[cfg.mainIdParam] = current.value.id;
  for (const t of cfg.tabs) {
    if (t.type === 'info') continue;
    try { tabRows[t.code] = listOf(await callService(t.code, params)); } catch (e) { tabRows[t.code] = []; }
  }
}
function openDetail(row) { current.value = row; activeTab.value = 0; detailOpen.value = true; loadTabs(); }
function switchTab(i) { activeTab.value = i; }
function reload() { loadStat(); loadList(); }
function askAction(a) { actionAsk.value = a; }
async function runAction() {
  if (!current.value || !actionAsk.value) return;
  acting.value = true;
  try {
    await callService(actionAsk.value.code, { id: current.value.id, field: actionAsk.value.field, value: actionAsk.value.value });
    actionAsk.value = null;
    reload();
    setTimeout(loadTabs, 300);
  } catch (e) { console.error(e); } finally { acting.value = false; }
}
function openForm() {
  Object.keys(form).forEach(k => delete form[k]);
  for (const f of cfg.form.fields) form[f.prop] = f.default || '';
  formOpen.value = true;
}
async function submitForm() {
  acting.value = true;
  try {
    const body = {};
    for (const f of cfg.form.fields) body[f.prop] = form[f.prop] || '';
    await callService(cfg.form.code, body);
    formOpen.value = false;
    reload();
  } catch (e) { console.error(e); } finally { acting.value = false; }
}
async function loadPicker() {
  if (!cfg.picker) return;
  try {
    pickerOptions.value = listOf(await callService(cfg.picker.code, {}));
    if (pickerOptions.value.length && !pickerVal.value) pickerVal.value = pickerOptions.value[0][cfg.picker.valueProp];
  } catch (e) { pickerOptions.value = []; }
}
onMounted(async () => { await loadPicker(); loadStat(); loadList(); });

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.metrics, (m, i) => {
        return (openBlock(), createElementBlock("div", {
          key: m.key,
          class: normalizeClass(["fm-metric", 'fm-g' + (i % 4)])
        }, [
          createElementVNode("div", _hoisted_3, toDisplayString(metricText(stat.value[m.key], m)), 1),
          createElementVNode("div", _hoisted_4, toDisplayString(m.label), 1)
        ], 2))
      }), 128))
    ]),
    (cfg.picker)
      ? (openBlock(), createElementBlock("div", _hoisted_5, [
          createElementVNode("span", _hoisted_6, toDisplayString(cfg.picker.label), 1),
          withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((pickerVal).value = $event)),
            class: "fm-input",
            onChange: reload
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(pickerOptions.value, (o) => {
              return (openBlock(), createElementBlock("option", {
                key: o[cfg.picker.valueProp],
                value: o[cfg.picker.valueProp]
              }, toDisplayString(o[cfg.picker.labelProp]), 9, _hoisted_7))
            }), 128))
          ], 544), [
            [vModelSelect, pickerVal.value]
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_8, [
      withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((query.keyword) = $event)),
        class: "fm-input",
        placeholder: cfg.searchHint,
        onKeyup: withKeys(reload, ["enter"])
      }, null, 40, _hoisted_9), [
        [vModelText, query.keyword]
      ]),
      createElementVNode("button", {
        class: "fm-btn fm-btn-primary",
        onClick: reload
      }, "查询")
    ]),
    (cfg.statusOptions && cfg.statusOptions.length)
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(['', ...cfg.statusOptions], (s) => {
            return (openBlock(), createElementBlock("button", {
              key: s,
              class: normalizeClass(["fm-chip", { active: query.status === s }]),
              onClick: $event => (setStatus(s))
            }, toDisplayString(s || '全部'), 11, _hoisted_11))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_12, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
        return (openBlock(), createElementBlock("div", {
          key: row.id,
          class: "fm-item",
          onClick: $event => (openDetail(row))
        }, [
          createElementVNode("div", _hoisted_14, [
            createElementVNode("span", _hoisted_15, toDisplayString(row[cfg.listTitle]), 1),
            createElementVNode("span", {
              class: normalizeClass(["fm-tag", statusClass(row)])
            }, toDisplayString(row[cfg.listStatus]), 3)
          ]),
          createElementVNode("div", _hoisted_16, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.listMeta, (f) => {
              return (openBlock(), createElementBlock("span", {
                key: f.prop
              }, toDisplayString(f.label) + "：" + toDisplayString(fmt(row[f.prop], f)), 1))
            }), 128))
          ])
        ], 8, _hoisted_13))
      }), 128)),
      (!loading.value && !rows.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无符合条件的数据"))
        : createCommentVNode("", true)
    ]),
    (cfg.form)
      ? (openBlock(), createElementBlock("button", {
          key: 2,
          class: "fm-fab",
          onClick: openForm
        }, toDisplayString(cfg.form.fab), 1))
      : createCommentVNode("", true),
    (detailOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 3,
          class: "fm-mask",
          onClick: _cache[3] || (_cache[3] = withModifiers($event => (detailOpen.value = false), ["self"]))
        }, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", _hoisted_19, [
              createElementVNode("span", _hoisted_20, toDisplayString(cfg.dialogTitle), 1),
              createElementVNode("button", {
                class: "fm-sheet-close",
                onClick: _cache[2] || (_cache[2] = $event => (detailOpen.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", _hoisted_22, toDisplayString(current.value && current.value[cfg.listTitle]), 1),
              createElementVNode("div", _hoisted_23, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.tabs, (t, ti) => {
                  return (openBlock(), createElementBlock("button", {
                    key: t.name,
                    class: normalizeClass(["fm-tab", { active: activeTab.value === ti }]),
                    onClick: $event => (switchTab(ti))
                  }, toDisplayString(t.name), 11, _hoisted_24))
                }), 128))
              ]),
              (cfg.tabs[activeTab.value])
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    (cfg.tabs[activeTab.value].type === 'info')
                      ? (openBlock(), createElementBlock("div", _hoisted_26, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.detailFields, (f) => {
                            return (openBlock(), createElementBlock("div", {
                              key: f.prop,
                              class: "fm-info-item"
                            }, [
                              createElementVNode("span", _hoisted_27, toDisplayString(f.label), 1),
                              createElementVNode("span", _hoisted_28, toDisplayString(current.value ? fmt(current.value[f.prop], f) : '-'), 1)
                            ]))
                          }), 128))
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList((tabRows[cfg.tabs[activeTab.value].code] || []), (r) => {
                            return (openBlock(), createElementBlock("div", {
                              key: r.id,
                              class: "fm-sub-card"
                            }, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.tabs[activeTab.value].columns, (c) => {
                                return (openBlock(), createElementBlock("div", {
                                  key: c.prop,
                                  class: "fm-sub-row"
                                }, [
                                  createElementVNode("span", _hoisted_29, toDisplayString(c.label), 1),
                                  createElementVNode("span", _hoisted_30, toDisplayString(fmt(r[c.prop], c)), 1)
                                ]))
                              }), 128))
                            ]))
                          }), 128)),
                          (!(tabRows[cfg.tabs[activeTab.value].code] || []).length)
                            ? (openBlock(), createElementBlock("div", _hoisted_31, "暂无关联数据"))
                            : createCommentVNode("", true)
                        ], 64))
                  ]))
                : createCommentVNode("", true),
              (cfg.actions && cfg.actions.length)
                ? (openBlock(), createElementBlock("div", _hoisted_32, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.actions, (a) => {
                      return (openBlock(), createElementBlock("button", {
                        key: a.label,
                        class: "fm-btn fm-btn-primary",
                        onClick: $event => (askAction(a))
                      }, toDisplayString(a.label), 9, _hoisted_33))
                    }), 128))
                  ]))
                : createCommentVNode("", true)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (actionAsk.value)
      ? (openBlock(), createElementBlock("div", {
          key: 4,
          class: "fm-mask",
          onClick: _cache[5] || (_cache[5] = withModifiers($event => (actionAsk.value = null), ["self"]))
        }, [
          createElementVNode("div", _hoisted_34, [
            _cache[8] || (_cache[8] = createElementVNode("div", { class: "fm-confirm-title" }, "操作确认", -1)),
            createElementVNode("div", _hoisted_35, "确认对「" + toDisplayString(current.value && current.value[cfg.listTitle]) + "」执行「" + toDisplayString(actionAsk.value.label) + "」？", 1),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("button", {
                class: "fm-btn",
                onClick: _cache[4] || (_cache[4] = $event => (actionAsk.value = null))
              }, "取消"),
              createElementVNode("button", {
                class: "fm-btn fm-btn-primary",
                disabled: acting.value,
                onClick: runAction
              }, "确认", 8, _hoisted_37)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (formOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 5,
          class: "fm-mask",
          onClick: _cache[7] || (_cache[7] = withModifiers($event => (formOpen.value = false), ["self"]))
        }, [
          createElementVNode("div", _hoisted_38, [
            createElementVNode("div", _hoisted_39, [
              createElementVNode("span", _hoisted_40, toDisplayString(cfg.form.title), 1),
              createElementVNode("button", {
                class: "fm-sheet-close",
                onClick: _cache[6] || (_cache[6] = $event => (formOpen.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_41, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.form.fields, (f) => {
                return (openBlock(), createElementBlock("div", {
                  key: f.prop,
                  class: "fm-form-row"
                }, [
                  createElementVNode("label", _hoisted_42, [
                    createTextVNode(toDisplayString(f.label), 1),
                    (f.required)
                      ? (openBlock(), createElementBlock("em", _hoisted_43, "*"))
                      : createCommentVNode("", true)
                  ]),
                  (f.type === 'select')
                    ? withDirectives((openBlock(), createElementBlock("select", {
                        key: 0,
                        "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                        class: "fm-input"
                      }, [
                        _cache[9] || (_cache[9] = createElementVNode("option", { value: "" }, "请选择", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(f.options, (o) => {
                          return (openBlock(), createElementBlock("option", {
                            key: o,
                            value: o
                          }, toDisplayString(o), 9, _hoisted_45))
                        }), 128))
                      ], 8, _hoisted_44)), [
                        [vModelSelect, form[f.prop]]
                      ])
                    : (f.type === 'textarea')
                      ? withDirectives((openBlock(), createElementBlock("textarea", {
                          key: 1,
                          "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                          class: "fm-textarea",
                          rows: "3"
                        }, null, 8, _hoisted_46)), [
                          [vModelText, form[f.prop]]
                        ])
                      : withDirectives((openBlock(), createElementBlock("input", {
                          key: 2,
                          "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                          class: "fm-input",
                          placeholder: f.placeholder || ''
                        }, null, 8, _hoisted_47)), [
                          [vModelText, form[f.prop]]
                        ])
                ]))
              }), 128)),
              createElementVNode("button", {
                class: "fm-btn fm-btn-primary fm-submit",
                disabled: acting.value,
                onClick: submitForm
              }, toDisplayString(acting.value ? '提交中…' : '提交'), 9, _hoisted_48)
            ])
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-67c7c7c5"]]);

export { Page, Page as default };
