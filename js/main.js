class Student {
  #name;
  #sub1;
  #sub2;
  #sub3;
  #attendance;

  constructor(name, sub1, sub2, sub3, attendance) {
    this.name = name;
    this.sub1 = sub1;
    this.sub2 = sub2;
    this.sub3 = sub3;
    this.attendance = attendance;
  }

  #checkScore(val, label) {
    if (val === "" || val === null || val === undefined || isNaN(Number(val))) {
      throw new Error(`Invalid ${label}`);
    }
    const num = Number(val);
    if (num < 0 || num > 100) {
      throw new Error(`${label} must be between 0 and 100`);
    }
    return num;
  }

  set name(val) {
    if (typeof val !== "string" || val.trim() === "") {
      throw new Error("Student name is required");
    }
    this.#name = val.trim();
  }

  get name() {
    return this.#name;
  }

  set sub1(val) {
    this.#sub1 = this.#checkScore(val, "Subject 1");
  }

  get sub1() {
    return this.#sub1;
  }

  set sub2(val) {
    this.#sub2 = this.#checkScore(val, "Subject 2");
  }

  get sub2() {
    return this.#sub2;
  }

  set sub3(val) {
    this.#sub3 = this.#checkScore(val, "Subject 3");
  }

  get sub3() {
    return this.#sub3;
  }

  set attendance(val) {
    this.#attendance = this.#checkScore(val, "Attendance");
  }

  get attendance() {
    return this.#attendance;
  }

  getAverage() {
    return (this.#sub1 + this.#sub2 + this.#sub3) / 3;
  }
}
const students = [];

function renderStudents() {
    function getStudentStatus(student) {
  const avg = student.getAverage();
  if (avg >= 50) {
    return { text: "ناجح", badgeClass: "bg-success" };
  }
  if (student.attendance >= 75 && avg >= 45 && avg < 50) {
    return { text: "مستحق للرأفة", badgeClass: "bg-warning text-dark" };
  }
  return { text: "راسب", badgeClass: "bg-danger" };
}

function deleteStudent(index) {
  students.splice(index, 1);
  renderStudents();
}

function renderStudents() {
  const listBox = document.getElementById("studentsListBox");
  if (!listBox) return;

  if (students.length === 0) {
    listBox.innerHTML = "<p class='text-muted mb-0'>لا يوجد طلاب مضافون بعد.</p>";
    return;
  }

  const rows = students
    .map((s, index) => {
      const status = getStudentStatus(s);
      return `
        <tr>
          <td>${index + 1}</td>
          <td class="fw-bold">${s.name}</td>
          <td>${s.sub1}</td>
          <td>${s.sub2}</td>
          <td>${s.sub3}</td>
          <td>${s.attendance}%</td>
          <td>${s.getAverage().toFixed(2)}</td>
          <td><span class="badge ${status.badgeClass}">${status.text}</span></td>
          <td>
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${index})">حذف</button>
          </td>
        </tr>
      `;
    })
    .join("");

  listBox.innerHTML = `
    <div class="table-responsive">
      <table class="table table-bordered table-hover align-middle text-center mb-0">
        <thead class="table-light">
          <tr>
            <th>#</th>
            <th>اسم الطالب</th>
            <th>مادة 1</th>
            <th>مادة 2</th>
            <th>مادة 3</th>
            <th>الحضور</th>
            <th>المتوسط</th>
            <th>الحالة</th>
            <th>إجراء</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}
  const listBox = document.getElementById("studentsListBox");
  if (students.length === 0) {
    listBox.innerHTML = "<p class='text-muted'>لا يوجد طلاب مضافون بعد.</p>";
    return;
  }

  listBox.innerHTML = students
    .map(
      (s, index) => `
      <div class="border rounded p-2 mb-2">
        <strong>${index + 1}. ${s.name}</strong> |
        المواد: ${s.sub1}، ${s.sub2}، ${s.sub3} |
        الحضور: ${s.attendance}% |
        المتوسط: ${s.getAverage().toFixed(2)}
      </div>
    `
    )
    .join("");
}
document.getElementById("addStudentBtn").addEventListener("click", () => {
  const errorBox = document.getElementById("errorBox");
  errorBox.textContent = "";

  try {
    const nameInput = document.getElementById("studentName").value;
    const sub1Input = document.getElementById("sub1").value;
    const sub2Input = document.getElementById("sub2").value;
    const sub3Input = document.getElementById("sub3").value;
    const attendanceInput = document.getElementById("attendance").value;

    const student = new Student(nameInput, sub1Input, sub2Input, sub3Input, attendanceInput);
    students.push(student);

    renderStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("attendance").value = "";
  } catch (err) {
    errorBox.textContent = err.message;
  }
});
document.getElementById("mercyBtn").addEventListener("click", () => {
  const errorBox = document.getElementById("errorBox");
  const reportBox = document.getElementById("mercyReportBox");
  errorBox.textContent = "";

  if (students.length === 0) {
    reportBox.innerHTML = "<p class='text-muted'>أضف طلاباً أولاً لتفعيل لجنة الرأفة.</p>";
    return;
  }

  const mercyResults = students
    .filter((s) => s.attendance >= 75 && s.getAverage() >= 45 && s.getAverage() < 50)
    .map((s) => {
      const bonus = Number((50 - s.getAverage()).toFixed(2));
      const newAvg = Number((s.getAverage() + bonus).toFixed(2));
      return {
        name: s.name,
        oldAvg: s.getAverage().toFixed(2),
        bonus,
        newAvg: newAvg.toFixed(2),
      };
    });

  if (mercyResults.length === 0) {
    reportBox.innerHTML = "<p class='text-info'>لا يوجد طلاب مستحقون لدرجات الرأفة حالياً.</p>";
    return;
  }

  reportBox.innerHTML = mercyResults
    .map(
      (r) => `
      <div class="alert alert-success py-2 mb-2">
        <strong>${r.name}</strong> —
        المتوسط السابق: ${r.oldAvg} |
        درجات الرأفة: +${r.bonus} |
        المتوسط الجديد: <strong>${r.newAvg}</strong>
      </div>
    `
    )
    .join("");
});
renderStudents();