// Show / hide the speaking script
document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const box = document.getElementById(btn.dataset.target);
    box.hidden = !box.hidden;
    btn.textContent = box.hidden ? 'Show script' : 'Hide script';
  });
});

// Checklist that remembers checkmarks on this device
const KEY = 'fi-prep-checks';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const boxes = document.querySelectorAll('.checks input');
function update() {
  let done = 0;
  boxes.forEach(b => {
    b.closest('li').classList.toggle('ticked', b.checked);
    if (b.checked) done++;
  });
  document.getElementById('progress').textContent = done + ' of ' + boxes.length + ' done';
}
boxes.forEach(b => {
  b.checked = !!saved[b.dataset.id];
  b.addEventListener('change', () => {
    saved[b.dataset.id] = b.checked;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    update();
  });
});
update();
