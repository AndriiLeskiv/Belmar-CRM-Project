const loadButton = document.getElementById('loadStatuses');
const tableBody = document.getElementById('statusesTable');

function formatDate(date, endOfDay = false) {
    if (!date) return null;

    return endOfDay
        ? `${date} 23:59:59`
        : `${date} 00:00:00`;
}

function getDefaultDateFrom() {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return formatDate(date.toISOString().split('T')[0]);
}

function getCurrentDateTime() {
    const now = new Date();

    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mi = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

async function loadStatuses() {
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;

    const payload = {
        date_from: formatDate(dateFrom) || getDefaultDateFrom(),
        date_to: formatDate(dateTo, true) || getCurrentDateTime(),
        page: 0,
        limit: 100
    };

    tableBody.innerHTML = '<tr><td colspan="4">Loading...</td></tr>';

    try {
        const result = await apiRequest('getstatuses', payload);

        if (!(result.status === true || result.status === 'true')) {
            tableBody.innerHTML = `<tr><td colspan="4">${result.error || 'Error'}</td></tr>`;
            return;
        }

        let data = result.data;

        if (typeof data === 'string') {
            data = JSON.parse(data);
        }

        if (!Array.isArray(data) || !data.length) {
            tableBody.innerHTML = '<tr><td colspan="4">No data found</td></tr>';
            return;
        }

        tableBody.innerHTML = data.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.email}</td>
                <td>${item.status}</td>
                <td>${item.ftd}</td>
            </tr>
        `).join('');

    } catch (error) {
        tableBody.innerHTML = '<tr><td colspan="4">Request failed</td></tr>';
        console.error(error);
    }
}

if (loadButton) {
    loadButton.addEventListener('click', loadStatuses);
    loadStatuses();
}