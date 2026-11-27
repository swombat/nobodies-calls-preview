// Community Calls data, shared by community-calls-2027.js (the full page) and community-calls.js (the homepage box).
// Edit the calls here only. Each call is [ISO date, theme key, note, optional agenda items].
var CC_MEET = "https://meet.google.com/ers-prkd-rzt";
var CC_THEMES = {
  new:{name:"Newcomers",wk:"1st",blurb:"For first-timers and the curious. How things work and how to get involved from day one."},
  rec:{name:"Recruitment",wk:"2nd",blurb:"Teams in need, key roles and volunteering presentations, so everyone can find where they fit."},
  upd:{name:"Community and updates",wk:"3rd",blurb:"How the year is going: timeline, changes and team presentations."},
  art:{name:"Barrios and art",wk:"4th",blurb:"What the community makes: art projects, barrio speed dating and meet and greets, and barrio announcements."},
  wild:{name:"Wild card",wk:"5th",blurb:"When a month has a fifth Thursday: socials, extra presentations, open invite."},
  retro:{name:"Retro"},
  alm:{name:"ALM week"},
  off:{name:"Off"}
};
var CC_CALLS = [
 ["2026-12-03","new","Sound policy: what it is and what’s changing"],
 ["2026-12-10","rec","Open roles we’re looking for"],
 ["2026-12-17","upd","Day after the General Assembly: results"],
 ["2026-12-24","off","Holidays"],["2026-12-31","off","Holidays"],
 ["2027-01-07","new","Ticket sales planned to open in January"],
 ["2027-01-14","rec","Join the 2027 teams"],["2027-01-21","upd","Setup planning"],["2027-01-28","art","Barrio speed dating",["Barrio registration and art grants: how to apply","Barrio speed dating"]],
 ["2027-02-04","new","What is setup? How we build the city"],["2027-02-11","rec","Roles needed during setup"],["2027-02-18","upd","Setup planning"],["2027-02-25","art","Barrio and artist arrivals"],
 ["2027-03-04","new","What happens during the event? How the city runs"],["2027-03-11","rec","Roles needed during the event"],["2027-03-18","upd","Event-time planning"],["2027-03-25","art","Art during the event (Easter week)"],
 ["2027-04-01","new","What is strike? How we leave no trace"],["2027-04-08","rec","Roles needed for strike"],["2027-04-15","upd","Strike planning"],["2027-04-22","art","Barrio and art strike: leave no trace",["Leave no trace for barrios and art","Help us strike the city"]],["2027-04-29","wild",""],
 ["2027-05-06","new","First time? A walk through the survival guide"],["2027-05-13","rec","Last call before site: final Q&A",["Final Q&A before site","Last chance to sign up for shifts"]],
 ["2027-05-20","off","Site prep and first crew"],["2027-05-27","off","Setup week"],["2027-06-03","off","Pre-event week"],
 ["2027-06-10","off","Event week, <a href=\"event-dates-2027.html\">7 to 13 June (TBC)</a>"],["2027-06-17","off","Strike"],["2027-06-24","off","Site return"],
 ["2027-07-01","retro","Welcome home! First call after the event",["Welcome home! How was it?","ALM proposals are open"]],
 ["2027-07-08","rec","How was it for you? Share your experience"],
 ["2027-07-15","upd","Finance update and how the debriefs are going"],
 ["2027-07-22","art","Show and tell: your highlights from the playa"],["2027-07-29","wild",""],
 ["2027-08-05","off","Summer break"],["2027-08-12","off","Summer break"],["2027-08-19","off","Summer break"],["2027-08-26","off","Summer break"],
 ["2027-09-02","new","What is the ALM and how to take part",["What is the ALM and how to take part","Debrief results","Open ALM proposals"]],["2027-09-09","rec","Roles for the ALM. Last call for ALM proposals"],
 ["2027-09-16","upd","ALM proposals close"],["2027-09-23","art","TBD, maybe ALM-focused"],
 ["2027-09-30","wild","ALM proposal pitches, before the agenda vote"],
 ["2027-10-07","new","ALM info pack goes out"],
 ["2027-10-14","alm","ALM starts tomorrow. Can’t come? Join online"],
 ["2027-10-21","upd","ALM outcomes and 2028 kick-off"],["2027-10-28","art",""],
 ["2027-11-04","new","First newcomer call of the 2028 cycle"],["2027-11-11","rec","Roles for 2028 advertised"],
 ["2027-11-18","upd","Budget and proposals ahead of the GA"],["2027-11-25","art",""],
 ["2027-12-02","new",""],["2027-12-09","rec",""],["2027-12-16","upd","GA week (date to be confirmed)"],
 ["2027-12-23","off","Holidays"],["2027-12-30","off","Holidays"]
].map(([d,t,n,a])=>({d,t,n,a,date:new Date(d+"T12:00:00")}));
