const { ref, computed, onMounted, onBeforeUnmount, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createTextVNode, normalizeStyle, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "bb" };
const _hoisted_2 = { class: "bb-head" };
const _hoisted_3 = { class: "bb-kpis" };
const _hoisted_4 = { class: "bb-kpi-val" };
const _hoisted_5 = { class: "bb-kpi-label" };
const _hoisted_6 = { class: "bb-main" };
const _hoisted_7 = { class: "bb-panel bb-left" };
const _hoisted_8 = { class: "bb-panel-head" };
const _hoisted_9 = { class: "bb-pill" };
const _hoisted_10 = {
  class: "bb-tabs",
  role: "tablist"
};
const _hoisted_11 = ["aria-selected"];
const _hoisted_12 = { class: "bb-tab-count" };
const _hoisted_13 = ["aria-selected"];
const _hoisted_14 = { class: "bb-tab-count" };
const _hoisted_15 = {
  class: "bb-stu-list",
  role: "tabpanel"
};
const _hoisted_16 = ["onDragstart", "onClick"];
const _hoisted_17 = { class: "bb-stu-body" };
const _hoisted_18 = { class: "bb-stu-line" };
const _hoisted_19 = { class: "bb-stu-name" };
const _hoisted_20 = { class: "bb-stu-meta" };
const _hoisted_21 = { class: "bb-stu-tags" };
const _hoisted_22 = {
  key: 0,
  class: "bb-picked"
};
const _hoisted_23 = {
  key: 0,
  class: "bb-empty"
};
const _hoisted_24 = { class: "bb-left-foot" };
const _hoisted_25 = { class: "bb-panel bb-center" };
const _hoisted_26 = { class: "bb-panel-head" };
const _hoisted_27 = { class: "bb-panel-head-main" };
const _hoisted_28 = { class: "bb-panel-sub" };
const _hoisted_29 = { class: "bb-pill soft" };
const _hoisted_30 = { class: "bb-bld-list" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = { class: "bb-bld-main" };
const _hoisted_33 = { class: "bb-bld-name" };
const _hoisted_34 = { class: "bb-ellipsis" };
const _hoisted_35 = { class: "bb-bld-meta" };
const _hoisted_36 = { class: "bb-bar" };
const _hoisted_37 = { class: "bb-bld-free" };
const _hoisted_38 = {
  key: 0,
  class: "bb-floors"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = { class: "bb-floor-top" };
const _hoisted_41 = { class: "bb-floor-no" };
const _hoisted_42 = { class: "bb-floor-meta" };
const _hoisted_43 = { class: "bb-floor-foot" };
const _hoisted_44 = { class: "bb-floor-bar" };
const _hoisted_45 = {
  key: 0,
  class: "bb-empty small"
};
const _hoisted_46 = {
  key: 0,
  class: "bb-empty"
};
const _hoisted_47 = { class: "bb-panel bb-right" };
const _hoisted_48 = { class: "bb-panel-head" };
const _hoisted_49 = { class: "bb-panel-head-main" };
const _hoisted_50 = { class: "bb-panel-title" };
const _hoisted_51 = {
  key: 0,
  class: "bb-panel-sub"
};
const _hoisted_52 = {
  key: 1,
  class: "bb-panel-sub"
};
const _hoisted_53 = { class: "bb-room-head" };
const _hoisted_54 = { class: "bb-room-title" };
const _hoisted_55 = { class: "bb-room-no" };
const _hoisted_56 = { class: "bb-room-meta" };
const _hoisted_57 = { class: "bb-beds" };
const _hoisted_58 = ["onClick", "onDragover", "onDragleave", "onDrop"];
const _hoisted_59 = { class: "bb-bed-top" };
const _hoisted_60 = { class: "bb-bed-no" };
const _hoisted_61 = {
  key: 0,
  class: "bb-bed-pos"
};
const _hoisted_62 = { class: "bb-bed-main" };
const _hoisted_63 = { class: "bb-bed-stu" };
const _hoisted_64 = { class: "bb-bed-status" };
const _hoisted_65 = { class: "bb-bed-tag" };
const _hoisted_66 = { class: "bb-bed-foot" };
const _hoisted_67 = {
  key: 0,
  class: "bb-bed-busy"
};
const _hoisted_68 = {
  key: 0,
  class: "bb-empty big"
};
const _hoisted_69 = { class: "bb-dialog" };
const _hoisted_70 = { class: "bb-dialog-title" };
const _hoisted_71 = { class: "bb-dialog-body" };
const _hoisted_72 = { class: "bb-dialog-foot" };
const _hoisted_73 = {
  key: 1,
  class: "bb-toast"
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


const route = useRoute();
const appId = (route.path.match(/^\/app\/([^/]+)/) || [])[1] || '';
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);

const cfg = {
  statCode: 'dorm_bed_board_stat',
  studentCode: 'dorm_bed_board_student',
  bedCode: 'dorm_bed_board_beds',
  assignBedCode: 'dorm_bed_board_assign_bed',
  assignAllocCode: 'dorm_bed_board_assign_alloc',
  assignApplyCode: 'dorm_bed_board_assign_apply'
};

const kpis = [
  { key: 'freeBeds', label: '空闲床位', tone: 'blue' },
  { key: 'usedBeds', label: '已分配床位', tone: 'green' },
  { key: 'waitStudents', label: '待分配学生', tone: 'amber' },
  { key: 'buildings', label: '楼栋总数', tone: 'violet' }
];

const stat = ref({});
const students = ref([]);
const buildings = ref([]);
const picked = ref(null);
const dragging = ref(null);
const overBedId = ref('');
const activeGender = ref('男');
const selectedKey = ref('');
const openId = ref('');
const loading = ref(false);
const busy = ref(false);
const busyBedId = ref('');
const toast = ref('');
const alertBox = ref(null);
let toastTimer = null;

const maleCount = computed(() => students.value.filter((s) => s.gender === '男').length);
const femaleCount = computed(() => students.value.filter((s) => s.gender === '女').length);
const filteredStudents = computed(() => students.value.filter((s) => s.gender === activeGender.value));
const selectedFloor = computed(() => {
  for (const b of buildings.value) {
    for (const f of b.floors) {
      if (f.key === selectedKey.value) return f;
    }
  }
  return null;
});
const selectedRooms = computed(() => (selectedFloor.value ? selectedFloor.value.rooms : []));
const totalFree = computed(() => buildings.value.reduce((n, b) => n + b.free, 0));

function clean(v) {
  return String(v == null ? '' : v).replace(/^【测试】/, '').replace(/【测试】/g, '');
}
function shortName(v) {
  const s = clean(v);
  return s.length > 2 ? s.slice(-2) : s;
}
function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n;
}
function roomNum(no) {
  const m = String(no || '').match(/\d+/);
  return m ? Number(m[0]) : 0;
}
function bedNum(no) {
  const m = String(no || '').match(/(\d+)\s*$/);
  return m ? Number(m[1]) : 0;
}
function pct(free, total) {
  return total > 0 ? Math.max(0, Math.min(100, Math.round((free / total) * 100))) : 0;
}
function stateTone(status) {
  if (status === '启用' || status === '可住') return 'ok';
  if (status === '维修' || status === '预留') return 'warn';
  if (status === '停用' || status === '满员') return 'bad';
  return 'muted';
}
function bedClass(bed) {
  let tone = 'disabled';
  if (bed.bed_status === '已分配') tone = 'used';
  else if (bed.bed_status === '空闲') tone = 'free';
  else if (bed.bed_status === '损坏') tone = 'damaged';
  else if (bed.bed_status === '预留') tone = 'reserved';
  const over = overBedId.value === bed.id && bed.bed_status === '空闲';
  const match = !dragging.value || dragging.value.gender === bed.room_gender;
  return [tone, { over: over && match, bad: over && !match, busy: busyBedId.value === bed.id }];
}
function tip(msg) {
  toast.value = msg;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.value = ''; }, 2600);
}
function showAlert(message, title) {
  alertBox.value = { title: '无法完成分配', message: message };
}

function listOf(d) {
  if (Array.isArray(d)) return d;
  return (d && (d.rows || d.records)) || [];
}
async function callService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '服务调用失败');
  return json.data;
}

function buildTree(rows) {
  const roomMap = Object.create(null);
  for (const r of rows) {
    if (!r || !r.room_id || !r.building_id) continue;
    let room = roomMap[r.room_id];
    if (!room) {
      room = {
        id: r.room_id, buildingId: r.building_id, room_no: clean(r.room_no),
        floor: num(r.floor_no) || 1, gender: r.room_gender || '', type: r.room_type_name || '',
        status: r.room_status || '', beds: [], free: 0
      };
      roomMap[r.room_id] = room;
    }
    room.beds.push({
      id: r.id, bed_no: clean(r.bed_no), bed_position: r.bed_position, bed_type: r.bed_type,
      bed_status: r.bed_status, student_name: clean(r.student_name), room_gender: r.room_gender || '',
      room_id: r.room_id, room_no: clean(r.room_no), building_name: clean(r.building_name)
    });
  }
  const bmap = Object.create(null);
  for (const key in roomMap) {
    const room = roomMap[key];
    let bd = bmap[room.buildingId];
    if (!bd) {
      const sample = rows.find((x) => x.building_id === room.buildingId) || {};
      bd = {
        id: room.buildingId, name: clean(sample.building_name), no: sample.building_no || '',
        campus: sample.campus_name || '', status: sample.building_status || '',
        floors: [], rooms: [], beds: 0, free: 0
      };
      bmap[room.buildingId] = bd;
    }
    bd.rooms.push(room);
  }
  const out = [];
  for (const key in bmap) {
    const bd = bmap[key];
    bd.rooms.sort((a, b) => roomNum(a.room_no) - roomNum(b.room_no));
    const fmap = Object.create(null);
    for (const room of bd.rooms) {
      room.beds.sort((a, b) => bedNum(a.bed_no) - bedNum(b.bed_no));
      room.free = room.beds.filter((x) => x.bed_status === '空闲').length;
      let f = fmap[room.floor];
      if (!f) {
        f = {
          floor: room.floor, key: bd.id + '|' + room.floor, buildingId: bd.id, buildingName: bd.name,
          rooms: [], beds: 0, free: 0, gender: '', genderLabel: '未设置'
        };
        fmap[room.floor] = f;
      }
      f.rooms.push(room);
      f.beds += room.beds.length;
      f.free += room.free;
    }
    bd.floors = Object.keys(fmap).map((k) => fmap[k]).sort((a, b) => a.floor - b.floor);
    for (const f of bd.floors) {
      const genders = [];
      for (const room of f.rooms) {
        if (room.gender && genders.indexOf(room.gender) < 0) genders.push(room.gender);
      }
      f.gender = genders.length === 1 ? genders[0] : (genders.length > 1 ? '混' : '');
      f.genderLabel = f.gender === '男' ? '男生' : f.gender === '女' ? '女生' : f.gender === '混' ? '男女混住' : '未设置';
    }
    bd.beds = bd.rooms.reduce((n, r) => n + r.beds.length, 0);
    bd.free = bd.rooms.reduce((n, r) => n + r.free, 0);
    out.push(bd);
  }
  out.sort((a, b) => (a.no || '').localeCompare(b.no || ''));
  return out;
}

async function load(preserve) {
  loading.value = true;
  const prevKey = selectedKey.value;
  try { stat.value = listOf(await callService(cfg.statCode, {}))[0] || {}; } catch (e) { stat.value = {}; }
  try { students.value = listOf(await callService(cfg.studentCode, {})); } catch (e) { students.value = []; }
  let rows = [];
  try { rows = listOf(await callService(cfg.bedCode, {})); } catch (e) { rows = []; }
  buildings.value = buildTree(rows);

  let target = null;
  if (preserve && prevKey) {
    for (const b of buildings.value) {
      for (const f of b.floors) {
        if (f.key === prevKey) target = f;
      }
    }
  }
  if (target) {
    selectedKey.value = target.key;
    openId.value = target.buildingId;
  } else if (buildings.value.length) {
    const first = buildings.value[0];
    openId.value = first.id;
    selectedKey.value = first.floors.length ? first.floors[0].key : '';
  } else {
    openId.value = '';
    selectedKey.value = '';
  }
  loading.value = false;
}

function toggleBuilding(bd) {
  if (openId.value === bd.id) {
    openId.value = '';
    return;
  }
  openId.value = bd.id;
  if (bd.floors.length) selectedKey.value = bd.floors[0].key;
}
function selectFloor(floor) {
  selectedKey.value = floor.key;
}
function switchTab(value) {
  activeGender.value = value;
  if (picked.value && picked.value.gender !== value) picked.value = null;
}
function pickStudent(stu) {
  picked.value = stu;
  tip('已选择「' + clean(stu.student_name) + '」，再点击右侧空床即可分配');
}
function onDragStart(stu, e) {
  dragging.value = stu;
  picked.value = stu;
  if (e && e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', String(stu.id)); } catch (err) { /* ignore */ }
  }
}
function onDragEnd() {
  dragging.value = null;
  overBedId.value = '';
}
function onDragOver(bed) {
  if (bed.bed_status === '空闲') overBedId.value = bed.id;
}
function onDragLeave(bed) {
  if (overBedId.value === bed.id) overBedId.value = '';
}
function onDrop(bed) {
  overBedId.value = '';
  tryAssign(bed);
}
function onBedClick(bed) {
  if (busy.value) return;
  if (!picked.value) {
    tip('请先在左侧选中一名待分配学生');
    return;
  }
  tryAssign(bed);
}
async function tryAssign(bed) {
  if (busy.value) return;
  const stu = dragging.value || picked.value;
  if (!stu) {
    tip('请先从左侧选择一名待分配学生');
    return;
  }
  if (!bed || bed.bed_status !== '空闲') {
    tip('该床位当前为「' + ((bed && bed.bed_status) || '未知') + '」，不能分配');
    return;
  }
  if (!stu.gender) {
    showAlert('学生信息缺少性别，分配未完成');
    return;
  }
  if (!bed.room_gender) {
    showAlert('该房间未设置入住性别，分配未完成');
    return;
  }
  if (stu.gender !== bed.room_gender) {
    showAlert('学生性别与房间入住性别不一致，分配未完成');
    return;
  }
  await assign(stu, bed);
}
async function assign(stu, bed) {
  busy.value = true;
  busyBedId.value = bed.id;
  try {
    const r1 = await callService(cfg.assignBedCode, { bedId: bed.id, studentUser: stu.student_user || '' });
    if (Number(r1) === 0) throw new Error('床位已被占用，请刷新后重试');
    await callService(cfg.assignAllocCode, {
      stuName: stu.student_name,
      studentNo: stu.student_no,
      buildingName: bed.building_name,
      roomNo: bed.room_no,
      bedNo: bed.bed_no
    });
    await callService(cfg.assignApplyCode, { stuId: stu.id });
    students.value = students.value.filter((s) => s.id !== stu.id);
    if (picked.value && picked.value.id === stu.id) picked.value = null;
    dragging.value = null;
    await load(true);
    tip('分配成功：' + clean(stu.student_name) + ' → ' + bed.building_name + ' ' + bed.room_no + ' ' + bed.bed_no);
  } catch (e) {
    showAlert('分配失败：' + (e.message || '服务异常'));
  } finally {
    busy.value = false;
    busyBedId.value = '';
  }
}

onMounted(() => load(false));
onBeforeUnmount(() => { if (toastTimer) clearTimeout(toastTimer); });

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[4] || (_cache[4] = createStaticVNode("<div class=\"bb-brand\" data-v-255f10d4><div class=\"bb-brand-icon\" data-v-255f10d4><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" data-v-255f10d4><path d=\"M4 7h11a4 4 0 0 1 4 4v6h-2v-2H4v2H2V7h2zm0 6h13a2 2 0 0 0-2-2H4v2z\" fill=\"currentColor\" data-v-255f10d4></path></svg></div><div class=\"bb-brand-text\" data-v-255f10d4><div class=\"bb-brand-title\" data-v-255f10d4>公寓床位拖拽分配台</div><div class=\"bb-brand-sub\" data-v-255f10d4>楼栋 → 楼层 → 房间 → 床位 · 拖拽学生完成分配</div></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(kpis, (k) => {
          return createElementVNode("div", {
            key: k.key,
            class: normalizeClass(["bb-kpi", k.tone])
          }, [
            createElementVNode("div", _hoisted_4, toDisplayString(stat.value[k.key] != null ? stat.value[k.key] : 0), 1),
            createElementVNode("div", _hoisted_5, toDisplayString(k.label), 1)
          ], 2)
        }), 64))
      ])
    ]),
    createElementVNode("main", _hoisted_6, [
      createElementVNode("aside", _hoisted_7, [
        createElementVNode("div", _hoisted_8, [
          _cache[5] || (_cache[5] = createElementVNode("div", { class: "bb-panel-head-main" }, [
            createElementVNode("div", { class: "bb-panel-title" }, "待分配学生"),
            createElementVNode("div", { class: "bb-panel-sub" }, "已批准且尚未分配床位")
          ], -1)),
          createElementVNode("span", _hoisted_9, toDisplayString(students.value.length) + " 人", 1)
        ]),
        createElementVNode("div", _hoisted_10, [
          createElementVNode("button", {
            type: "button",
            role: "tab",
            "aria-selected": activeGender.value === '男',
            class: normalizeClass(["bb-tab", { active: activeGender.value === '男' }]),
            onClick: _cache[0] || (_cache[0] = $event => (switchTab('男')))
          }, [
            _cache[6] || (_cache[6] = createElementVNode("i", { class: "bb-tab-dot male" }, null, -1)),
            _cache[7] || (_cache[7] = createElementVNode("span", null, "待分配男生", -1)),
            createElementVNode("span", _hoisted_12, toDisplayString(maleCount.value), 1)
          ], 10, _hoisted_11),
          createElementVNode("button", {
            type: "button",
            role: "tab",
            "aria-selected": activeGender.value === '女',
            class: normalizeClass(["bb-tab", { active: activeGender.value === '女' }]),
            onClick: _cache[1] || (_cache[1] = $event => (switchTab('女')))
          }, [
            _cache[8] || (_cache[8] = createElementVNode("i", { class: "bb-tab-dot female" }, null, -1)),
            _cache[9] || (_cache[9] = createElementVNode("span", null, "待分配女生", -1)),
            createElementVNode("span", _hoisted_14, toDisplayString(femaleCount.value), 1)
          ], 10, _hoisted_13)
        ]),
        createElementVNode("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(filteredStudents.value, (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: normalizeClass(["bb-stu", { picked: picked.value && picked.value.id === s.id, dragging: dragging.value && dragging.value.id === s.id }]),
              draggable: "true",
              onDragstart: $event => (onDragStart(s, $event)),
              onDragend: onDragEnd,
              onClick: $event => (pickStudent(s))
            }, [
              createElementVNode("div", {
                class: normalizeClass(["bb-avatar", s.gender === '女' ? 'female' : 'male'])
              }, toDisplayString(shortName(s.student_name)), 3),
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, [
                  createElementVNode("span", _hoisted_19, toDisplayString(clean(s.student_name)), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["bb-gender", s.gender === '女' ? 'female' : 'male'])
                  }, toDisplayString(s.gender || '未填'), 3)
                ]),
                createElementVNode("div", _hoisted_20, toDisplayString(s.student_no) + " · " + toDisplayString(s.college_name || '学院待定'), 1),
                createElementVNode("div", _hoisted_21, [
                  createElementVNode("span", null, toDisplayString(s.expect_room_type || '房型待定'), 1),
                  createElementVNode("span", null, toDisplayString(s.grade || '年级待定'), 1)
                ])
              ]),
              (picked.value && picked.value.id === s.id)
                ? (openBlock(), createElementBlock("span", _hoisted_22, "已选"))
                : createCommentVNode("", true)
            ], 42, _hoisted_16))
          }), 128)),
          (!filteredStudents.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                _cache[10] || (_cache[10] = createElementVNode("div", { class: "bb-empty-icon" }, "◎", -1)),
                createElementVNode("div", null, "暂无" + toDisplayString(activeGender.value === '男' ? '男生' : '女生') + "待分配学生", 1)
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_24, [
          (picked.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                _cache[11] || (_cache[11] = createTextVNode(" 已选 ", -1)),
                createElementVNode("b", null, toDisplayString(clean(picked.value.student_name)), 1),
                _cache[12] || (_cache[12] = createTextVNode("，拖到右侧空床或点击空床完成分配 ", -1))
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode("拖拽或点选学生，再点击右侧空床完成分配")
              ], 64))
        ])
      ]),
      createElementVNode("section", _hoisted_25, [
        createElementVNode("div", _hoisted_26, [
          createElementVNode("div", _hoisted_27, [
            _cache[13] || (_cache[13] = createElementVNode("div", { class: "bb-panel-title" }, "楼栋 · 楼层", -1)),
            createElementVNode("div", _hoisted_28, toDisplayString(buildings.value.length) + " 栋 · 点击楼栋展开或收起楼层", 1)
          ]),
          createElementVNode("span", _hoisted_29, "剩余 " + toDisplayString(totalFree.value) + " 床", 1)
        ]),
        createElementVNode("div", _hoisted_30, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(buildings.value, (bd) => {
            return (openBlock(), createElementBlock("div", {
              key: bd.id,
              class: normalizeClass(["bb-bld", { open: bd.id === openId.value }])
            }, [
              createElementVNode("div", {
                class: "bb-bld-head",
                onClick: $event => (toggleBuilding(bd))
              }, [
                _cache[16] || (_cache[16] = createElementVNode("div", { class: "bb-bld-icon" }, [
                  createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    createElementVNode("path", {
                      d: "M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4h5a1 1 0 0 1 1 1v11h-7v-3h-2v3H4zm3-3h2v-2H7v2zm0-4h2v-2H7v2zm0-4h2V8H7v2zm4 8h2v-2h-2v2zm0-4h2v-2h-2v2zm0-4h2V8h-2v2zm6 8h2v-2h-2v2zm0-4h2v-2h-2v2z",
                      fill: "currentColor"
                    })
                  ])
                ], -1)),
                createElementVNode("div", _hoisted_32, [
                  createElementVNode("div", _hoisted_33, [
                    createElementVNode("span", _hoisted_34, toDisplayString(bd.name), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["bb-state", stateTone(bd.status)])
                    }, toDisplayString(bd.status), 3)
                  ]),
                  createElementVNode("div", _hoisted_35, toDisplayString(bd.campus || '校区待定') + " · " + toDisplayString(bd.no) + " · " + toDisplayString(bd.rooms.length) + " 间房 · " + toDisplayString(bd.beds) + " 张床位", 1),
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: pct(bd.free, bd.beds) + '%' })
                    }, null, 4)
                  ])
                ]),
                createElementVNode("div", _hoisted_37, [
                  createElementVNode("b", null, toDisplayString(bd.free), 1),
                  _cache[14] || (_cache[14] = createElementVNode("span", null, "剩余床位", -1))
                ]),
                createElementVNode("div", {
                  class: normalizeClass(["bb-caret", { up: bd.id === openId.value }])
                }, [...(_cache[15] || (_cache[15] = [
                  createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    createElementVNode("path", {
                      d: "M6 9l6 6 6-6",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2.2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    })
                  ], -1)
                ]))], 2)
              ], 8, _hoisted_31),
              (bd.id === openId.value)
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(bd.floors, (f) => {
                      return (openBlock(), createElementBlock("div", {
                        key: f.key,
                        class: normalizeClass(["bb-floor", { active: selectedKey.value === f.key }]),
                        onClick: $event => (selectFloor(f))
                      }, [
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("span", _hoisted_41, [
                            createTextVNode(toDisplayString(f.floor), 1),
                            _cache[17] || (_cache[17] = createElementVNode("small", null, "层", -1))
                          ]),
                          createElementVNode("span", {
                            class: normalizeClass(["bb-gender", f.gender === '女' ? 'female' : f.gender === '男' ? 'male' : 'mixed'])
                          }, toDisplayString(f.genderLabel), 3)
                        ]),
                        createElementVNode("div", _hoisted_42, toDisplayString(f.rooms.length) + " 间房 · " + toDisplayString(f.beds) + " 张床位", 1),
                        createElementVNode("div", _hoisted_43, [
                          createElementVNode("span", null, [
                            _cache[18] || (_cache[18] = createTextVNode("剩余 ", -1)),
                            createElementVNode("b", null, toDisplayString(f.free), 1),
                            _cache[19] || (_cache[19] = createTextVNode(" 床", -1))
                          ]),
                          createElementVNode("i", _hoisted_44, [
                            createElementVNode("em", {
                              style: normalizeStyle({ width: pct(f.free, f.beds) + '%' })
                            }, null, 4)
                          ])
                        ])
                      ], 10, _hoisted_39))
                    }), 128)),
                    (!bd.floors.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_45, "该楼栋暂无房间"))
                      : createCommentVNode("", true)
                  ]))
                : createCommentVNode("", true)
            ], 2))
          }), 128)),
          (!buildings.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [...(_cache[20] || (_cache[20] = [
                createElementVNode("div", { class: "bb-empty-icon" }, "◎", -1),
                createElementVNode("div", null, "暂无楼栋数据", -1)
              ]))]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_47, [
        createElementVNode("div", _hoisted_48, [
          createElementVNode("div", _hoisted_49, [
            createElementVNode("div", _hoisted_50, [
              (selectedFloor.value)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(toDisplayString(selectedFloor.value.buildingName) + " · " + toDisplayString(selectedFloor.value.floor) + " 层", 1)
                  ], 64))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createTextVNode("房间与床位")
                  ], 64))
            ]),
            (selectedFloor.value)
              ? (openBlock(), createElementBlock("div", _hoisted_51, toDisplayString(selectedFloor.value.rooms.length) + " 间房 · " + toDisplayString(selectedFloor.value.beds) + " 张床位 · 剩余 " + toDisplayString(selectedFloor.value.free) + " 床 ", 1))
              : (openBlock(), createElementBlock("div", _hoisted_52, "请在中间选择楼栋下的楼层"))
          ]),
          _cache[21] || (_cache[21] = createStaticVNode("<div class=\"bb-legend\" data-v-255f10d4><span data-v-255f10d4><i class=\"lg free\" data-v-255f10d4></i>空闲</span><span data-v-255f10d4><i class=\"lg used\" data-v-255f10d4></i>已分配</span><span data-v-255f10d4><i class=\"lg damaged\" data-v-255f10d4></i>已损坏</span><span data-v-255f10d4><i class=\"lg reserved\" data-v-255f10d4></i>预留</span></div>", 1))
        ]),
        createElementVNode("div", {
          class: normalizeClass(["bb-rooms", { loading: loading.value }])
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(selectedRooms.value, (room) => {
            return (openBlock(), createElementBlock("div", {
              key: room.id,
              class: "bb-room"
            }, [
              createElementVNode("div", _hoisted_53, [
                createElementVNode("div", _hoisted_54, [
                  createElementVNode("span", _hoisted_55, toDisplayString(room.room_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["bb-gender", room.gender === '女' ? 'female' : room.gender === '男' ? 'male' : 'mixed'])
                  }, toDisplayString(room.gender ? room.gender + '生' : '未设置'), 3)
                ]),
                createElementVNode("span", {
                  class: normalizeClass(["bb-state", stateTone(room.status)])
                }, toDisplayString(room.status), 3)
              ]),
              createElementVNode("div", _hoisted_56, [
                createElementVNode("span", null, toDisplayString(room.type || '房型未定'), 1),
                createElementVNode("span", null, "床位 " + toDisplayString(room.beds.length), 1),
                createElementVNode("span", null, "空余 " + toDisplayString(room.free), 1),
                createElementVNode("span", null, toDisplayString(room.floor) + " 层", 1)
              ]),
              createElementVNode("div", _hoisted_57, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(room.beds, (bed) => {
                  return (openBlock(), createElementBlock("div", {
                    key: bed.id,
                    class: normalizeClass(["bb-bed", bedClass(bed)]),
                    onClick: $event => (onBedClick(bed)),
                    onDragover: withModifiers($event => (onDragOver(bed)), ["prevent"]),
                    onDragleave: $event => (onDragLeave(bed)),
                    onDrop: withModifiers($event => (onDrop(bed)), ["prevent"])
                  }, [
                    createElementVNode("div", _hoisted_59, [
                      createElementVNode("span", _hoisted_60, toDisplayString(bed.bed_no), 1),
                      (bed.bed_position)
                        ? (openBlock(), createElementBlock("span", _hoisted_61, toDisplayString(bed.bed_position), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      (bed.bed_status === '已分配')
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createElementVNode("span", _hoisted_63, toDisplayString(bed.student_name || '已分配'), 1),
                            _cache[22] || (_cache[22] = createElementVNode("span", { class: "bb-bed-tag" }, "已分配", -1))
                          ], 64))
                        : (bed.bed_status === '损坏')
                          ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                              _cache[23] || (_cache[23] = createElementVNode("span", { class: "bb-bed-status" }, "已损坏", -1)),
                              _cache[24] || (_cache[24] = createElementVNode("span", { class: "bb-bed-tag" }, "待维修", -1))
                            ], 64))
                          : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                              createElementVNode("span", _hoisted_64, toDisplayString(bed.bed_status), 1),
                              createElementVNode("span", _hoisted_65, toDisplayString(bed.bed_status === '空闲' ? '可分配' : '暂不可分配'), 1)
                            ], 64))
                    ]),
                    createElementVNode("div", _hoisted_66, toDisplayString(bed.bed_type || '标准床位'), 1),
                    (busyBedId.value === bed.id)
                      ? (openBlock(), createElementBlock("div", _hoisted_67, "分配中…"))
                      : createCommentVNode("", true)
                  ], 42, _hoisted_58))
                }), 128))
              ])
            ]))
          }), 128)),
          (!selectedRooms.value.length && !loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_68, [...(_cache[25] || (_cache[25] = [
                createElementVNode("div", { class: "bb-empty-icon" }, "◎", -1),
                createElementVNode("div", null, "该楼层暂无房间，请选择其它楼层", -1)
              ]))]))
            : createCommentVNode("", true)
        ], 2),
        _cache[26] || (_cache[26] = createElementVNode("div", { class: "bb-rule" }, [
          createElementVNode("span", { class: "bb-rule-dot" }),
          createTextVNode(" 分配规则：学生性别须与房间入住性别一致；损坏/预留/停用床位不可分配。 ")
        ], -1))
      ])
    ]),
    (alertBox.value)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "bb-mask",
          onClick: _cache[3] || (_cache[3] = withModifiers($event => (alertBox.value = null), ["self"]))
        }, [
          createElementVNode("div", _hoisted_69, [
            _cache[27] || (_cache[27] = createElementVNode("div", { class: "bb-dialog-icon" }, "!", -1)),
            createElementVNode("div", _hoisted_70, toDisplayString(alertBox.value.title), 1),
            createElementVNode("div", _hoisted_71, toDisplayString(alertBox.value.message), 1),
            createElementVNode("div", _hoisted_72, [
              createElementVNode("button", {
                type: "button",
                class: "bb-btn",
                onClick: _cache[2] || (_cache[2] = $event => (alertBox.value = null))
              }, "知道了")
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (toast.value)
      ? (openBlock(), createElementBlock("div", _hoisted_73, toDisplayString(toast.value), 1))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-255f10d4"]]);

export { Page, Page as default };
