const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  if (due !== null) {
    const dateError = 'Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD';
    if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      throw new Error(dateError);
    }
    const [year, month, day] = due.split('-').map(Number);
    const isLeapYear = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
    const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year === 0 || month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) {
      throw new Error(dateError);
    }
  }

  let maxId = 0;
  for (const task of list) {
    maxId = Math.max(maxId, Number(task.id.slice(1)));
  }
  const newTask = { id: 'T' + (maxId + 1), title: trimmedTitle, due, done: false };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
