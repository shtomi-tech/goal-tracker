(function () {
  "use strict";

  var STORAGE_KEY = "goal-tracker:students";

  var MILESTONE_TEMPLATES = [
    { id: "hensachi-40", group: "模試 偏差値", label: "偏差値40", title: "模試で偏差値40達成" },
    { id: "hensachi-45", group: "模試 偏差値", label: "偏差値45", title: "模試で偏差値45達成" },
    { id: "hensachi-50", group: "模試 偏差値", label: "偏差値50", title: "模試で偏差値50達成" },
    { id: "hensachi-55", group: "模試 偏差値", label: "偏差値55", title: "模試で偏差値55達成" },
    { id: "hensachi-60", group: "模試 偏差値", label: "偏差値60", title: "模試で偏差値60達成" },
    { id: "hensachi-65", group: "模試 偏差値", label: "偏差値65", title: "模試で偏差値65達成" },
    { id: "hensachi-70", group: "模試 偏差値", label: "偏差値70", title: "模試で偏差値70達成" },
    { id: "eiken-3", group: "英検", label: "英検3級", title: "英検3級 合格" },
    { id: "eiken-pre2", group: "英検", label: "英検準2級", title: "英検準2級 合格" },
    { id: "eiken-2", group: "英検", label: "英検2級", title: "英検2級 合格" },
    { id: "eiken-pre1", group: "英検", label: "英検準1級", title: "英検準1級 合格" }
  ];

  var TEMPLATE_GROUPS = MILESTONE_TEMPLATES.reduce(function (groups, tpl) {
    if (groups.indexOf(tpl.group) === -1) groups.push(tpl.group);
    return groups;
  }, []);

  var els = {
    viewList: document.getElementById("view-list"),
    viewDetail: document.getElementById("view-detail"),
    dashboardSummary: document.getElementById("dashboard-summary"),
    studentGrid: document.getElementById("student-grid"),
    studentCount: document.getElementById("student-count"),
    emptyState: document.getElementById("empty-state"),
    btnAddStudent: document.getElementById("btn-add-student"),
    btnBack: document.getElementById("btn-back"),
    btnDeleteStudent: document.getElementById("btn-delete-student"),
    inputName: document.getElementById("input-name"),
    inputUniversity: document.getElementById("input-university"),
    inputHensachi: document.getElementById("input-hensachi"),
    inputTargetHensachi: document.getElementById("input-target-hensachi"),
    mapCaption: document.getElementById("map-caption"),
    stepSections: [
      document.getElementById("step-section-1"),
      document.getElementById("step-section-2"),
      document.getElementById("step-section-3")
    ],
    stepMarkers: [
      document.getElementById("step-marker-1"),
      document.getElementById("step-marker-2"),
      document.getElementById("step-marker-3")
    ],
    hensachiGauge: document.getElementById("hensachi-gauge"),
    hensachiGaugeMarker: document.getElementById("hensachi-gauge-marker"),
    hensachiGaugeTarget: document.getElementById("hensachi-gauge-target"),
    hensachiGap: document.getElementById("hensachi-gap"),
    milestoneTemplates: document.getElementById("milestone-templates"),
    milestoneList: document.getElementById("milestone-list"),
    milestoneEmpty: document.getElementById("milestone-empty")
  };

  var DEFAULT_MAP_CAPTION = "3つの問いに答えて、目標までの道筋を可視化する";

  var HENSACHI_GAUGE_MIN = 40;
  var HENSACHI_GAUGE_MAX = 70;

  var state = {
    students: loadStudents(),
    currentId: null
  };

  var lastCompletedMilestoneId = null;

  function loadStudents() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students));
  }

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function findStudent(id) {
    for (var i = 0; i < state.students.length; i++) {
      if (state.students[i].id === id) return state.students[i];
    }
    return null;
  }

  function showView(name) {
    els.viewList.hidden = name !== "list";
    els.viewDetail.hidden = name !== "detail";
  }

  function computeStepDone(student) {
    return [
      !!(student.university && student.university.trim()),
      student.hensachi !== "" && student.hensachi != null,
      student.milestones.length > 0
    ];
  }

  function getLatestNextAction(student) {
    for (var i = student.milestones.length - 1; i >= 0; i--) {
      var action = student.milestones[i].nextAction;
      if (action && action.trim()) return action.trim();
    }
    return null;
  }

  function hasAnyNextAction(student) {
    return student.milestones.some(function (m) {
      return m.nextAction && m.nextAction.trim();
    });
  }

  // ---- List view ----

  function renderList() {
    els.studentGrid.innerHTML = "";
    els.studentCount.textContent = state.students.length + "人の生徒";
    els.emptyState.hidden = state.students.length !== 0;

    state.students.forEach(function (student) {
      els.studentGrid.appendChild(buildStudentCard(student));
    });

    renderDashboardSummary();
  }

  function renderDashboardSummary() {
    var students = state.students;
    var total = students.length;
    var mapComplete = students.filter(function (s) {
      return computeStepDone(s).every(Boolean);
    }).length;
    var hensachiValues = students
      .map(function (s) { return parseFloat(s.hensachi); })
      .filter(function (v) { return !isNaN(v); });
    var avgHensachi = hensachiValues.length
      ? (hensachiValues.reduce(function (sum, v) { return sum + v; }, 0) / hensachiValues.length).toFixed(1)
      : "—";
    var needsAction = students.filter(function (s) {
      return s.milestones.length > 0 && !hasAnyNextAction(s);
    }).length;

    els.dashboardSummary.hidden = total === 0;
    if (total === 0) return;

    els.dashboardSummary.innerHTML = "";
    [
      { value: String(total), label: "生徒数" },
      { value: String(mapComplete), label: "地図完成" },
      { value: avgHensachi, label: "平均偏差値" },
      { value: String(needsAction), label: "次の一手 未設定" }
    ].forEach(function (stat) {
      var cell = document.createElement("div");
      cell.className = "dashboard-stat";

      var value = document.createElement("span");
      value.className = "value";
      value.textContent = stat.value;
      cell.appendChild(value);

      var label = document.createElement("span");
      label.className = "label";
      label.textContent = stat.label;
      cell.appendChild(label);

      els.dashboardSummary.appendChild(cell);
    });
  }

  function buildStudentCard(student) {
    var nextAction = getLatestNextAction(student);

    var card = document.createElement("button");
    card.type = "button";
    card.className = "student-card";
    card.dataset.id = student.id;
    card.setAttribute(
      "aria-label",
      (student.name || "氏名未設定") +
        "、第一志望 " + (student.university || "未設定") +
        "、偏差値 " + (student.hensachi !== "" && student.hensachi != null ? student.hensachi : "未設定") +
        "、マイルストーン " + student.milestones.length + "件" +
        (nextAction ? "、次の一手 " + nextAction : "")
    );

    var name = document.createElement("p");
    name.className = "card-name";
    name.textContent = student.name || "氏名未設定";
    card.appendChild(name);

    var university = document.createElement("p");
    university.className = "card-university";
    university.textContent = student.university || "第一志望未設定";
    card.appendChild(university);

    var stat = document.createElement("div");
    stat.className = "card-stat";
    var label = document.createElement("span");
    label.className = "label";
    label.textContent = "偏差値";
    var value = document.createElement("span");
    value.className = "value";
    value.textContent = student.hensachi !== "" && student.hensachi != null ? student.hensachi : "—";
    stat.appendChild(label);
    stat.appendChild(value);
    card.appendChild(stat);

    var milestoneCount = document.createElement("p");
    milestoneCount.className = "card-milestones";
    milestoneCount.textContent = "マイルストーン " + student.milestones.length + "件";
    card.appendChild(milestoneCount);

    if (nextAction) {
      var actionBox = document.createElement("div");
      actionBox.className = "card-next-action";

      var actionLabel = document.createElement("span");
      actionLabel.className = "label";
      actionLabel.textContent = "次の一手";
      actionBox.appendChild(actionLabel);

      var actionValue = document.createElement("span");
      actionValue.className = "value";
      actionValue.textContent = nextAction;
      actionBox.appendChild(actionValue);

      card.appendChild(actionBox);
    }

    var steps = document.createElement("div");
    steps.className = "card-steps";
    computeStepDone(student).forEach(function (isDone, index) {
      var dot = document.createElement("span");
      dot.className = "step-dot";
      dot.dataset.done = isDone ? "true" : "false";
      dot.textContent = isDone ? "✓" : String(index + 1);
      steps.appendChild(dot);
    });
    card.appendChild(steps);

    card.addEventListener("click", function () {
      openDetail(student.id);
    });

    return card;
  }

  // ---- Detail view ----

  function openDetail(id) {
    state.currentId = id;
    var student = findStudent(id);
    if (!student) return;

    els.inputName.value = student.name || "";
    els.inputUniversity.value = student.university || "";
    els.inputHensachi.value = student.hensachi != null ? student.hensachi : "";
    els.inputTargetHensachi.value = student.targetHensachi != null ? student.targetHensachi : "";

    renderMilestones(student);
    renderMilestoneTemplates(student);
    renderSteps(student);
    showView("detail");
    els.inputName.focus();
  }

  function renderSteps(student) {
    computeStepDone(student).forEach(function (isDone, index) {
      var section = els.stepSections[index];
      var marker = els.stepMarkers[index];
      var wasDone = section.dataset.done === "true";
      section.dataset.done = isDone ? "true" : "false";
      marker.textContent = isDone ? "✓" : String(index + 1);

      if (isDone && !wasDone) {
        replayAnimation(marker, "step-marker-pop");
      }
    });
    updateHensachiGauge(student);
    renderMotivationMessage(student);
  }

  function replayAnimation(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function updateHensachiGauge(student) {
    var value = parseFloat(student.hensachi);
    if (isNaN(value)) {
      els.hensachiGauge.hidden = true;
      return;
    }
    els.hensachiGauge.hidden = false;
    var clamped = Math.max(HENSACHI_GAUGE_MIN, Math.min(HENSACHI_GAUGE_MAX, value));
    var percent = ((clamped - HENSACHI_GAUGE_MIN) / (HENSACHI_GAUGE_MAX - HENSACHI_GAUGE_MIN)) * 100;
    els.hensachiGaugeMarker.style.left = percent + "%";

    var target = parseFloat(student.targetHensachi);
    if (isNaN(target)) {
      els.hensachiGaugeTarget.hidden = true;
      els.hensachiGap.hidden = true;
      return;
    }

    var targetClamped = Math.max(HENSACHI_GAUGE_MIN, Math.min(HENSACHI_GAUGE_MAX, target));
    var targetPercent = ((targetClamped - HENSACHI_GAUGE_MIN) / (HENSACHI_GAUGE_MAX - HENSACHI_GAUGE_MIN)) * 100;
    els.hensachiGaugeTarget.hidden = false;
    els.hensachiGaugeTarget.style.left = targetPercent + "%";

    var gap = target - value;
    var wasAchieved = els.hensachiGap.classList.contains("is-achieved");
    var isAchieved = gap <= 0;
    els.hensachiGap.hidden = false;
    els.hensachiGap.classList.toggle("is-achieved", isAchieved);
    els.hensachiGap.textContent = gap > 0
      ? "目標まであと " + gap.toFixed(1) + " ポイント"
      : "目標ラインに到達しています（+" + Math.abs(gap).toFixed(1) + "）";

    if (isAchieved && !wasAchieved) {
      replayAnimation(els.hensachiGap, "hensachi-gap-pulse");
    }
  }

  function renderMotivationMessage(student) {
    var name = (student.name || "").trim();
    var university = (student.university || "").trim();
    var value = parseFloat(student.hensachi);
    var target = parseFloat(student.targetHensachi);

    if (name && university && !isNaN(value) && !isNaN(target)) {
      var gap = target - value;
      els.mapCaption.textContent = gap > 0
        ? name + "さん、" + university + "まであと " + gap.toFixed(1) + " ポイント"
        : name + "さん、" + university + "の目標ラインに到達しています";
    } else {
      els.mapCaption.textContent = DEFAULT_MAP_CAPTION;
    }
  }

  function findMilestoneByTemplateId(student, templateId) {
    for (var i = 0; i < student.milestones.length; i++) {
      if (student.milestones[i].templateId === templateId) return student.milestones[i];
    }
    return null;
  }

  function renderMilestoneTemplates(student) {
    els.milestoneTemplates.innerHTML = "";

    TEMPLATE_GROUPS.forEach(function (group) {
      var groupTitle = document.createElement("p");
      groupTitle.className = "template-group-title";
      groupTitle.textContent = group;
      els.milestoneTemplates.appendChild(groupTitle);

      var chipRow = document.createElement("div");
      chipRow.className = "template-chips";

      MILESTONE_TEMPLATES.filter(function (tpl) {
        return tpl.group === group;
      }).forEach(function (tpl) {
        var selected = !!findMilestoneByTemplateId(student, tpl.id);

        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.setAttribute("aria-pressed", selected ? "true" : "false");
        chip.textContent = tpl.label;
        chip.addEventListener("click", function () {
          toggleTemplateMilestone(tpl);
        });

        chipRow.appendChild(chip);
      });

      els.milestoneTemplates.appendChild(chipRow);
    });
  }

  function toggleTemplateMilestone(tpl) {
    var student = findStudent(state.currentId);
    if (!student) return;

    var existing = findMilestoneByTemplateId(student, tpl.id);
    if (existing) {
      student.milestones = student.milestones.filter(function (m) {
        return m.id !== existing.id;
      });
    } else {
      student.milestones.push({
        id: generateId(), title: tpl.title, templateId: tpl.id, nextAction: "", done: false
      });
    }
    saveStudents();
    renderMilestones(student);
    renderMilestoneTemplates(student);
    renderSteps(student);
  }

  function renderMilestones(student) {
    els.milestoneList.innerHTML = "";
    els.milestoneEmpty.hidden = student.milestones.length !== 0;

    var sorted = student.milestones.slice().sort(function (a, b) {
      return (a.done ? 1 : 0) - (b.done ? 1 : 0);
    });

    var currentAssigned = false;
    var justCompletedId = lastCompletedMilestoneId;
    lastCompletedMilestoneId = null;

    sorted.forEach(function (milestone) {
      var isCurrent = !milestone.done && !currentAssigned;
      if (isCurrent) currentAssigned = true;

      var li = document.createElement("li");
      li.className = "milestone-row";
      li.dataset.done = milestone.done ? "true" : "false";
      li.dataset.current = isCurrent ? "true" : "false";

      if (milestone.id === justCompletedId) {
        li.classList.add("milestone-just-done");

        var flash = document.createElement("span");
        flash.className = "milestone-done-flash";
        flash.textContent = "達成！";
        li.appendChild(flash);
      }

      if (isCurrent) {
        var badge = document.createElement("span");
        badge.className = "milestone-current-badge";
        badge.textContent = "今の目標";
        li.appendChild(badge);
      }

      var top = document.createElement("div");
      top.className = "milestone-row-top";

      var checkLabel = document.createElement("label");
      checkLabel.className = "milestone-check";

      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "milestone-checkbox";
      checkbox.checked = !!milestone.done;
      checkbox.setAttribute("aria-label", "「" + milestone.title + "」を達成済みにする");
      checkbox.addEventListener("change", function () {
        toggleMilestoneDone(student.id, milestone.id, checkbox.checked);
      });
      checkLabel.appendChild(checkbox);

      var title = document.createElement("span");
      title.className = "milestone-title";
      title.textContent = milestone.title;
      checkLabel.appendChild(title);

      top.appendChild(checkLabel);

      var removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove";
      removeBtn.setAttribute("aria-label", "「" + milestone.title + "」を削除");
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", function () {
        removeMilestone(student.id, milestone.id);
      });
      top.appendChild(removeBtn);

      li.appendChild(top);

      var actionWrap = document.createElement("div");
      actionWrap.className = "milestone-action";

      var actionInputId = "milestone-action-" + milestone.id;

      var actionLabel = document.createElement("label");
      actionLabel.className = "milestone-action-label";
      actionLabel.setAttribute("for", actionInputId);
      actionLabel.textContent = "次の一手";
      actionWrap.appendChild(actionLabel);

      var actionInput = document.createElement("input");
      actionInput.type = "text";
      actionInput.id = actionInputId;
      actionInput.className = "milestone-action-input";
      actionInput.placeholder = "例: 毎日英単語を50個覚える";
      actionInput.autocomplete = "off";
      actionInput.value = milestone.nextAction || "";
      actionInput.addEventListener("input", function () {
        updateMilestoneAction(student.id, milestone.id, actionInput.value);
      });
      actionWrap.appendChild(actionInput);

      li.appendChild(actionWrap);

      els.milestoneList.appendChild(li);
    });
  }

  function updateMilestoneAction(studentId, milestoneId, value) {
    var student = findStudent(studentId);
    if (!student) return;
    var milestone = student.milestones.filter(function (m) {
      return m.id === milestoneId;
    })[0];
    if (!milestone) return;
    milestone.nextAction = value;
    saveStudents();
  }

  function toggleMilestoneDone(studentId, milestoneId, done) {
    var student = findStudent(studentId);
    if (!student) return;
    var milestone = student.milestones.filter(function (m) {
      return m.id === milestoneId;
    })[0];
    if (!milestone) return;
    milestone.done = done;
    saveStudents();
    lastCompletedMilestoneId = done ? milestoneId : null;
    renderMilestones(student);
  }

  function updateCurrentStudentField(field, value) {
    var student = findStudent(state.currentId);
    if (!student) return;
    student[field] = value;
    saveStudents();
    renderSteps(student);
  }

  function removeMilestone(studentId, milestoneId) {
    var student = findStudent(studentId);
    if (!student) return;
    student.milestones = student.milestones.filter(function (m) {
      return m.id !== milestoneId;
    });
    saveStudents();
    renderMilestones(student);
    renderMilestoneTemplates(student);
    renderSteps(student);
  }

  function deleteCurrentStudent() {
    var student = findStudent(state.currentId);
    if (!student) return;
    var ok = window.confirm(
      (student.name || "氏名未設定") + " を削除します。マイルストーンも含めて元に戻せません。よろしいですか？"
    );
    if (!ok) return;

    state.students = state.students.filter(function (s) {
      return s.id !== state.currentId;
    });
    saveStudents();
    state.currentId = null;
    renderList();
    showView("list");
  }

  // ---- Events ----

  els.btnAddStudent.addEventListener("click", function () {
    var student = {
      id: generateId(), name: "", university: "", hensachi: "", targetHensachi: "", milestones: []
    };
    state.students.unshift(student);
    saveStudents();
    openDetail(student.id);
  });

  els.btnBack.addEventListener("click", function () {
    state.currentId = null;
    renderList();
    showView("list");
  });

  els.btnDeleteStudent.addEventListener("click", deleteCurrentStudent);

  els.inputName.addEventListener("input", function () {
    updateCurrentStudentField("name", els.inputName.value);
  });

  els.inputUniversity.addEventListener("input", function () {
    updateCurrentStudentField("university", els.inputUniversity.value);
  });

  els.inputHensachi.addEventListener("input", function () {
    updateCurrentStudentField("hensachi", els.inputHensachi.value);
  });

  els.inputTargetHensachi.addEventListener("input", function () {
    updateCurrentStudentField("targetHensachi", els.inputTargetHensachi.value);
  });

  // ---- Init ----

  renderList();
  showView("list");
})();
