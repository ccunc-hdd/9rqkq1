const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "bd" };
const _hoisted_2 = { class: "bd-top" };
const _hoisted_3 = { class: "bd-kpi-value" };
const _hoisted_4 = { class: "bd-kpi-label" };
const _hoisted_5 = { class: "bd-body" };
const _hoisted_6 = { class: "bd-left bd-card" };
const _hoisted_7 = { class: "bd-card-head" };
const _hoisted_8 = { class: "bd-card-title" };
const _hoisted_9 = { class: "bd-card-sub" };
const _hoisted_10 = { class: "bd-stulist" };
const _hoisted_11 = ["onDragstart", "onClick"];
const _hoisted_12 = { class: "bd-stu-name" };
const _hoisted_13 = { class: "bd-stu-meta" };
const _hoisted_14 = {
  key: 0,
  class: "bd-empty"
};
const _hoisted_15 = { class: "bd-right bd-card" };
const _hoisted_16 = { class: "bd-card-head" };
const _hoisted_17 = { class: "bd-card-title" };
const _hoisted_18 = { class: "bd-card-sub" };
const _hoisted_19 = { class: "bd-rooms" };
const _hoisted_20 = { class: "bd-room-head" };
const _hoisted_21 = { class: "bd-room-name" };
const _hoisted_22 = { class: "bd-room-meta" };
const _hoisted_23 = { class: "bd-beds" };
const _hoisted_24 = ["onDragover", "onDragleave", "onDrop", "onClick"];
const _hoisted_25 = { class: "bd-bed-no" };
const _hoisted_26 = { class: "bd-bed-pos" };
const _hoisted_27 = { class: "bd-bed-status" };
const _hoisted_28 = {
  key: 0,
  class: "bd-bed-stu"
};
const _hoisted_29 = { class: "bd-confirm" };
const _hoisted_30 = { class: "bd-confirm-body" };
const _hoisted_31 = { class: "bd-confirm-foot" };
const _hoisted_32 = ["disabled"];
const _hoisted_33 = {
  key: 1,
  class: "bd-toast"
};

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


const cfg = {"code": "dorm_bed_board", "name": "公寓床位拖拽分配台", "sub": "公寓房源管理", "table": "lc_dorm_bed", "fn": 2241, "metrics": [{"key": "freeBeds", "label": "空闲床位", "icon": "M4 7h11a4 4 0 014 4v6h-2v-2H4v2H2V7h2zm0 6h13a2 2 0 00-2-2H4v2z"}, {"key": "usedBeds", "label": "已分配床位", "icon": "M9 11a4 4 0 100-8 4 4 0 000 8zm0 2c-3.3 0-6 1.8-6 4v3h12v-3c0-2.2-2.7-4-6-4zm8-2a3 3 0 100-6 3 3 0 000 6zm0 2c-.8 0-1.6.1-2.2.4 1.3 1 2.2 2.3 2.2 3.6v3h5v-3c0-2.2-2.2-4-5-4z"}, {"key": "waitStudents", "label": "待分配学生", "icon": "M12 2l10 18H2L12 2zm-1 6v6h2V8h-2zm0 8v2h2v-2h-2z"}, {"key": "doneAlloc", "label": "已分配记录", "icon": "M12 2a10 10 0 100 20 10 10 0 000-20zm-1 14.2l-3.6-3.6 1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6z"}], "leftTitle": "待分配学生（已批准未分配）", "rightTitle": "楼栋房间床位分布", "statCode": "dorm_bed_board_stat", "studentCode": "dorm_bed_board_student", "bedCode": "dorm_bed_board_beds", "assignBedCode": "dorm_bed_board_assign_bed", "assignAllocCode": "dorm_bed_board_assign_alloc", "tabs": []};
const route = useRoute();
const stat = ref({});
const students = ref([]);
const rooms = ref([]);
const picked = ref(null);
const dragging = ref(null);
const overBed = ref(null);
const ask = ref(null);
const acting = ref(false);
const toast = ref('');
const appId = (route.path.match(/^\/app\/([^/]+)/) || [])[1] || '';
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);
const freeCount = computed(() => rooms.value.reduce((n, r) => n + r.beds.filter(b => b.bed_status === '空闲').length, 0));

async function callService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-App-Id': appId }, body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '服务调用失败');
  return json.data;
}
function listOf(d) { if (Array.isArray(d)) return d; return (d && (d.rows || d.records)) || []; }
function tip(msg) { toast.value = msg; setTimeout(() => { toast.value = ''; }, 2200); }

async function load() {
  try { const d = await callService(cfg.statCode, {}); stat.value = (listOf(d)[0] || {}); } catch (e) { stat.value = {}; }
  try { students.value = listOf(await callService(cfg.studentCode, {})); } catch (e) { students.value = []; }
  try {
    const beds = listOf(await callService(cfg.bedCode, {}));
    const map = {};
    for (const b of beds) {
      const key = (b.building_name || '') + '|' + (b.room_no || '');
      if (!map[key]) map[key] = { room_key: key, building_name: b.building_name, room_no: b.room_no, room_type_name: b.room_type_name, beds: [], free: 0 };
      map[key].beds.push(b);
    }
    const arr = Object.values(map);
    arr.forEach(r => { r.free = r.beds.filter(b => b.bed_status === '空闲').length; });
    arr.sort((a, b) => (a.building_name + a.room_no).localeCompare(b.building_name + b.room_no));
    rooms.value = arr;
  } catch (e) { rooms.value = []; }
}
function onDragStart(s) { dragging.value = s; picked.value = s; }
function onDragEnd() { dragging.value = null; overBed.value = null; }
function onOver(b) { if (b.bed_status === '空闲') overBed.value = b.id; }
function onLeave(b) { if (overBed.value === b.id) overBed.value = null; }
function onDrop(b) { onLeave(b); tryAssign(b); }
function onBedClick(b) { if (picked.value) tryAssign(b); else tip('请先在左侧选择或拖拽一名待分配学生'); }
function pick(s) { picked.value = s; tip('已选择学生「' + s.student_name + '」，再点击右侧空闲床位'); }
function tryAssign(b) {
  if (!picked.value) { tip('请先选择学生'); return; }
  if (b.bed_status !== '空闲') { tip('该床位不是空闲状态，不能分配'); return; }
  ask.value = { student: picked.value, bed: b };
}
async function confirmAssign() {
  acting.value = true;
  try {
    const { student, bed } = ask.value;
    await callService(cfg.assignBedCode, { bedId: bed.id, studentUser: student.student_user || '' });
    await callService(cfg.assignAllocCode, {
      studentName: student.student_name, studentNo: student.student_no,
      buildingName: bed.building_name, roomNo: bed.room_no, bedNo: bed.bed_no,
      studentUser: student.student_user || ''
    });
    ask.value = null; picked.value = null;
    await load();
    tip('分配成功：' + student.student_name + ' → ' + bed.room_no + ' ' + bed.bed_no);
  } catch (e) { tip('分配失败：' + (e.message || '服务异常')); } finally { acting.value = false; }
}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.metrics, (m, i) => {
        return (openBlock(), createElementBlock("div", {
          class: normalizeClass(["bd-kpi", 'bd-g' + (i % 4)]),
          key: m.key
        }, [
          createElementVNode("div", _hoisted_3, toDisplayString(stat.value[m.key] || 0), 1),
          createElementVNode("div", _hoisted_4, toDisplayString(m.label), 1)
        ], 2))
      }), 128))
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", _hoisted_8, toDisplayString(cfg.leftTitle), 1),
          createElementVNode("span", _hoisted_9, "共 " + toDisplayString(students.value.length) + " 人 · 拖到右侧空床即可分配", 1)
        ]),
        createElementVNode("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(students.value, (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: normalizeClass(["bd-stu", { picked: picked.value && picked.value.id === s.id, dragging: dragging.value && dragging.value.id === s.id }]),
              draggable: "true",
              onDragstart: $event => (onDragStart(s)),
              onDragend: onDragEnd,
              onClick: $event => (pick(s))
            }, [
              createElementVNode("div", _hoisted_12, toDisplayString(s.student_name), 1),
              createElementVNode("div", _hoisted_13, toDisplayString(s.student_no) + " · " + toDisplayString(s.college_name || s.college || '-') + " · " + toDisplayString(s.expect_room_type || '-'), 1)
            ], 42, _hoisted_11))
          }), 128)),
          (!students.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无待分配学生"))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("span", _hoisted_17, toDisplayString(cfg.rightTitle), 1),
          createElementVNode("span", _hoisted_18, "空闲 " + toDisplayString(freeCount.value) + " 个床位 · 点击或拖拽学生到床位完成分配", 1)
        ]),
        createElementVNode("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rooms.value, (room) => {
            return (openBlock(), createElementBlock("div", {
              key: room.room_key,
              class: "bd-room"
            }, [
              createElementVNode("div", _hoisted_20, [
                createElementVNode("span", _hoisted_21, toDisplayString(room.building_name) + " " + toDisplayString(room.room_no), 1),
                createElementVNode("span", _hoisted_22, toDisplayString(room.room_type_name || '') + " · 空闲 " + toDisplayString(room.free) + " / " + toDisplayString(room.beds.length), 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(room.beds, (b) => {
                  return (openBlock(), createElementBlock("div", {
                    key: b.id,
                    class: normalizeClass(["bd-bed", [b.bed_status === '空闲' ? 'free' : 'used', { over: overBed.value === b.id }]]),
                    onDragover: withModifiers($event => (onOver(b)), ["prevent"]),
                    onDragleave: $event => (onLeave(b)),
                    onDrop: withModifiers($event => (onDrop(b)), ["prevent"]),
                    onClick: $event => (onBedClick(b))
                  }, [
                    createElementVNode("div", _hoisted_25, toDisplayString(b.bed_no), 1),
                    createElementVNode("div", _hoisted_26, toDisplayString(b.bed_position || ''), 1),
                    createElementVNode("div", _hoisted_27, toDisplayString(b.bed_status), 1),
                    (b.student_name)
                      ? (openBlock(), createElementBlock("div", _hoisted_28, toDisplayString(b.student_name), 1))
                      : createCommentVNode("", true)
                  ], 42, _hoisted_24))
                }), 128))
              ])
            ]))
          }), 128))
        ])
      ])
    ]),
    (ask.value)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "bd-mask",
          onClick: _cache[1] || (_cache[1] = withModifiers($event => (ask.value = null), ["self"]))
        }, [
          createElementVNode("div", _hoisted_29, [
            _cache[2] || (_cache[2] = createElementVNode("div", { class: "bd-confirm-title" }, "床位分配确认", -1)),
            createElementVNode("div", _hoisted_30, " 将学生「" + toDisplayString(ask.value.student.student_name) + "」（" + toDisplayString(ask.value.student.student_no) + "）分配到 「" + toDisplayString(ask.value.bed.building_name) + " " + toDisplayString(ask.value.bed.room_no) + " · " + toDisplayString(ask.value.bed.bed_no) + "」， 分配后该床位状态变为已分配，并生成一条住宿分配记录。 ", 1),
            createElementVNode("div", _hoisted_31, [
              createElementVNode("button", {
                class: "bd-btn",
                onClick: _cache[0] || (_cache[0] = $event => (ask.value = null))
              }, "取消"),
              createElementVNode("button", {
                class: "bd-btn bd-btn-primary",
                disabled: acting.value,
                onClick: confirmAssign
              }, toDisplayString(acting.value ? '分配中…' : '确认分配'), 9, _hoisted_32)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (toast.value)
      ? (openBlock(), createElementBlock("div", _hoisted_33, toDisplayString(toast.value), 1))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-81d06603"]]);

export { Page, Page as default };
