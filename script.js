function hideRow(btn) {
    btn.closest('tr').classList.add('hidden');
}

function showAll() {
    document.querySelectorAll('tr.hidden').forEach(tr => tr.classList.remove('hidden'));
}
