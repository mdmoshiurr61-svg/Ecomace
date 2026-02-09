setInterval(() => { document.getElementById('datetime').innerText = new Date().toLocaleString(); }, 1000);
function confirmlogin() { return confirm('Are you sure?'); }