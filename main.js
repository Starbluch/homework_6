const form = document.getElementById('form');
const radios = document.getElementsByName('visited');
const wrap = document.getElementById('eventWrap');
const eventInput = document.getElementById('event');
const err = document.getElementById('error');

radios.forEach(r => r.onchange = () => {

  const show = r.value === 'так' && r.checked;
  wrap.classList.toggle('hidden', !show);
  eventInput.required = show;
  if (!show) eventInput.value = '';

});

function getAge(d) {

  const b = new Date(d), t = new Date();
  let a = t.getFullYear() - b.getFullYear();
  if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--;
  return a;

}

form.onsubmit = e => {

  e.preventDefault();
  err.textContent = '';

  const birthVal = document.getElementById('birth').value; 
  if (!birthVal || getAge(birthVal) < 18) {
    err.textContent = 'Вам має бути 18+';
    return;
  }

  const visited = [...radios].find(r => r.checked)?.value;
  if (visited === 'так' && !eventInput.value.trim()) {
    err.textContent = 'Вкажіть захід';
    return;
  }

  const data = {
    
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    birth: birthVal,
    role: document.getElementById('role').value.trim(),
    visited,
    event: eventInput.value.trim()

  };

  console.log(data);
  alert('Форма відправлена');
  form.reset();
  wrap.classList.add('hidden');
};
