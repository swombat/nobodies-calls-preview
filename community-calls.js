// Community Calls box on the homepage.
// Shows the calls of the current month (Madrid time); the arrows peek at other months within the data.
// The calls, themes and Meet link come from community-calls-data.js (CC_CALLS, CC_THEMES, CC_MEET),
// the same data the full page community-calls-2027.html is built from.
(function () {
    'use strict';

    var list = document.getElementById('ccb-calls');
    if (!list || typeof CC_CALLS === 'undefined') return;

    var monthLabel = document.getElementById('ccb-month');
    var prevBtn = document.getElementById('ccb-prev');
    var nextBtn = document.getElementById('ccb-next');
    var CALL_HOUR = 20;   // 20:00 Madrid time, 90 minutes
    var PAGE = 'community-calls-2027.html';

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    // Current year-month in Europe/Madrid, regardless of the visitor's timezone.
    var parts = {};
    new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit'
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var nowMonth = parts.year + '-' + parts.month;

    var months = [];
    CC_CALLS.forEach(function (c) {
        var m = c.d.slice(0, 7);
        if (months.indexOf(m) === -1) months.push(m);
    });

    // Start on the current month; outside the data range, on the nearest month that has calls.
    var mi = months.length - 1;
    for (var i = 0; i < months.length; i++) {
        if (months[i] >= nowMonth) { mi = i; break; }
    }

    function calendarUrl(c) {
        var ymd = c.d.replace(/-/g, '');
        return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
            '&text=' + encodeURIComponent('NCA Community Call - ' + CC_THEMES[c.t].name) +
            '&dates=' + ymd + 'T' + pad(CALL_HOUR) + '0000/' + ymd + 'T213000' +
            '&ctz=Europe%2FMadrid' +
            '&details=' + encodeURIComponent('Theme, agenda and how to host: https://nobodies.team/community-calls-2027.html#' + c.d + '\n\nGoogle Meet: ' + CC_MEET) +
            '&location=' + encodeURIComponent('Google Meet');
    }

    function card(c) {
        var off = c.t === 'off';
        var day = c.date.getDate();
        var mon = c.date.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase();
        var pill = '<span class="ccb-pill" style="--b:var(--' + c.t + '-bg);--i:var(--' + c.t + '-ink)">' +
            (off ? c.n : CC_THEMES[c.t].name) + '</span>';
        var acts = '';
        if (!off) {
            acts = '<div class="ccb-links">' +
                    '<a href="' + CC_MEET + '" target="_blank" rel="noopener noreferrer">Join call</a>' +
                    '<a href="' + PAGE + '#' + c.d + '">See<span class="ccb-dm"> the</span> agenda</a>' +
                    '<a href="' + calendarUrl(c) + '" target="_blank" rel="noopener noreferrer">Add to calendar</a>' +
                '</div>';
            // Only calls without a host offer "Host this call" (there is no host data yet, so all do).
            if (!c.host) acts += '<a class="ccb-host" href="' + PAGE + '#host">Host this call</a>';
        }
        return '<div class="ccb-call' + (off ? ' off' : '') + '">' +
            '<div class="ccb-date"><b>' + day + '</b><span>' + mon + '</span></div>' +
            '<div class="ccb-body">' +
                '<div class="ccb-info">' +
                    '<div class="ccb-tl"><span class="ccb-name">' + (off ? 'No call' : 'Community Call') + '</span>' + pill + '</div>' +
                    (off ? '' : '<div class="ccb-when">Thursday, 8:00 PM (Madrid time)</div>') +
                '</div>' +
                '<div class="ccb-acts">' + acts + '</div>' +
            '</div>' +
        '</div>';
    }

    function render() {
        var m = months[mi];
        var calls = CC_CALLS.filter(function (c) { return c.d.indexOf(m) === 0; });
        monthLabel.textContent = calls[0].date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
        list.innerHTML = calls.map(card).join('');
        prevBtn.disabled = mi === 0;
        nextBtn.disabled = mi === months.length - 1;
    }

    prevBtn.addEventListener('click', function () { if (mi > 0) { mi--; render(); } });
    nextBtn.addEventListener('click', function () { if (mi < months.length - 1) { mi++; render(); } });
    render();
})();
