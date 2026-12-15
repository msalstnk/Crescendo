// API 연결 지점: 실제 백엔드 주소에 맞게 수정하세요.
const API_BASE = ""; // 예: "http://localhost:8080"
const USE_MOCK_DATA = true; // 백엔드 API 준비 후 false로 변경

const teams = [
  {id:1,name:"Midnight Echo",genre:"Alternative Rock",icon:"◉",members:["민","서","준","윤"],count:5,description:"얼터너티브 록 기반의 에너지 넘치는 사운드"},
  {id:2,name:"Sunday Drive",genre:"J-POP",icon:"✳",members:["지","현","우","아"],count:4,description:"청량한 J-POP과 시티팝을 연주하는 팀"},
  {id:3,name:"Velvet Room",genre:"R&B / Soul",icon:"◌",members:["수","민","하"],count:4,description:"그루브와 감성적인 보컬을 중심으로"},
  {id:4,name:"Noise Garden",genre:"Indie Rock",icon:"✦",members:["도","예","찬","진"],count:5,description:"개성 있는 인디 록 사운드를 만드는 팀"}
];
const schedules = [
  {id:1,date:"2026-12-09",time:"18:00",end:"20:00",team:"Midnight Echo",place:"음악관 B1 합주실",type:"rehearsal"},
  {id:2,date:"2026-12-10",time:"19:00",end:"21:00",team:"Sunday Drive",place:"학생회관 302호",type:"rehearsal"},
  {id:3,date:"2026-12-12",time:"14:00",end:"17:00",team:"Velvet Room",place:"음악관 B1 합주실",type:"rehearsal"},
  {id:4,date:"2026-12-13",time:"17:00",end:"19:00",team:"Noise Garden",place:"음악관 B1 합주실",type:"performance"},
  {id:5,date:"2026-12-15",time:"18:30",end:"20:30",team:"Midnight Echo",place:"음악관 B1 합주실",type:"rehearsal"},
  {id:6,date:"2026-12-17",time:"19:00",end:"21:00",team:"Sunday Drive",place:"학생회관 302호",type:"rehearsal"}
];
const sheets = [
  {id:1,title:"踊り子",artist:"Vaundy",category:"jpop",key:"A",file:"PDF"},
  {id:2,title:"밤편지",artist:"아이유 (IU)",category:"kpop",key:"G",file:"PDF"},
  {id:3,title:"怪獣の花唄",artist:"Vaundy",category:"jpop",key:"D",file:"PDF"},
  {id:4,title:"나는 나비",artist:"YB",category:"band",key:"E",file:"PDF"},
  {id:5,title:"너의 이름은 OST - Sparkle",artist:"RADWIMPS",category:"jpop",key:"C",file:"PDF"},
  {id:6,title:"좋은 밤 좋은 꿈",artist:"너드커넥션",category:"band",key:"F",file:"PDF"}
];
let selectedDate = "2026-12-09";
let calendarDate = new Date(2026,11,1);
let activeSheetFilter = "all";
let modalMode = "";


const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const dateFmt = (date) => new Date(date+"T00:00:00").toLocaleDateString("ko-KR",{month:"long",day:"numeric",weekday:"short"});
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2400)}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function switchView(view){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${view}`));
  $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  const names={overview:"대시보드",teams:"합주팀 관리",schedule:"합주 시간 관리",sheets:"악보 라이브러리"};
  $("#breadcrumbCurrent").textContent=names[view];
  $("#sidebar").classList.remove("open");
  if(view==="schedule")renderCalendar();
}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.go)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));

function renderOverview(){
  $("#statTeams").innerHTML=`${teams.length}<span>팀</span>`;
  $("#statRehearsals").innerHTML=`${schedules.length}<span>회</span>`;
  $("#statSheets").innerHTML=`${sheets.length}<span>곡</span>`;
  $("#upcomingList").innerHTML=schedules.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,4).map(s=>{
    const d=new Date(s.date+"T00:00:00");
    return `<div class="upcoming-item"><div class="date-box"><strong>${d.getDate()}</strong><small>${d.toLocaleDateString("en-US",{month:"short"}).toUpperCase()}</small></div><div class="event-info"><strong>${escapeHTML(s.team)}</strong><small>${escapeHTML(s.place)}</small></div><span class="event-time">${s.time}</span></div>`;
  }).join("");
  $("#teamPreview").innerHTML=teams.slice(0,4).map(t=>`<div class="preview-team"><div class="team-art">${t.icon}</div><div><strong>${escapeHTML(t.name)}</strong><small>${escapeHTML(t.genre)}</small></div><span class="preview-count">${t.count}명</span></div>`).join("");
}
function renderTeams(){
  const q=$("#teamSearch").value.trim().toLowerCase();
  const filtered=teams.filter(t=>(t.name+" "+t.genre).toLowerCase().includes(q));
  $("#teamCount").textContent=`총 ${filtered.length}개 팀`;
  $("#teamGrid").innerHTML=filtered.map(t=>`<article class="team-card"><div class="team-card-top"><div class="team-cover">${t.icon}</div><span class="team-tag">${escapeHTML(t.genre)}</span></div><h3>${escapeHTML(t.name)}</h3><p>${escapeHTML(t.description)}</p><div class="team-members"><div class="member-stack">${t.members.slice(0,4).map(m=>`<span class="member-dot">${escapeHTML(m)}</span>`).join("")}</div><span class="member-label">멤버 ${t.count}명</span><button class="card-more" data-team-edit="${t.id}" aria-label="팀 수정">···</button></div></article>`).join("")||`<div class="empty-state">검색 결과가 없습니다.</div>`;
  $$("[data-team-edit]").forEach(b=>b.addEventListener("click",()=>showToast("팀 상세/수정 API를 연결할 수 있습니다.")));
}

function renderCalendar(){
  const year=calendarDate.getFullYear(),month=calendarDate.getMonth();
  $("#calendarMonth").textContent=`${year}년 ${month+1}월`;
  const first=new Date(year,month,1),last=new Date(year,month+1,0);
  const start=first.getDay(),total=Math.ceil((start+last.getDate())/7)*7;
  const weekdays=["일","월","화","수","목","금","토"];
  let html=weekdays.map(d=>`<div class="calendar-cell weekday">${d}</div>`).join("");
  for(let i=0;i<total;i++){
    const day=i-start+1, date=new Date(year,month,day), key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    const inMonth=day>0&&day<=last.getDate(), events=schedules.filter(s=>s.date===key);
    html+=`<div class="calendar-cell ${inMonth?"":"muted"} ${selectedDate===key?"selected":""}" data-date="${key}"><span class="day-number">${date.getDate()}</span>${events.slice(0,2).map(e=>`<span class="calendar-event ${e.type==="performance"?"performance":""}">${escapeHTML(e.team)}</span>`).join("")}</div>`;
  }
  $("#calendarGrid").innerHTML=html;
  $$("[data-date]").forEach(cell=>cell.addEventListener("click",()=>{selectedDate=cell.dataset.date;renderCalendar()}));
  $("#selectedDateTitle").textContent=dateFmt(selectedDate);
  const dayEvents=schedules.filter(s=>s.date===selectedDate);
  $("#dayEvents").innerHTML=dayEvents.length?dayEvents.map(e=>`<div class="day-event"><strong>${escapeHTML(e.team)} ${e.type==="performance"?"· 공연":"· 합주"}</strong><small>${e.time} – ${e.end}</small><small>${escapeHTML(e.place)}</small></div>`).join(""):`<div class="empty-state">등록된 일정이 없습니다.<br>새로운 합주 일정을 등록해보세요.</div>`;
}
$("#prevMonth").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()-1);renderCalendar()});
$("#nextMonth").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()+1);renderCalendar()});

function renderSheets(){
  const q=$("#sheetSearch").value.trim().toLowerCase();
  const filtered=sheets.filter(s=>(activeSheetFilter==="all"||s.category===activeSheetFilter)&&(s.title+" "+s.artist).toLowerCase().includes(q));
  $("#sheetCount").textContent=`${filtered.length}개 악보`;
  $("#sheetGrid").innerHTML=filtered.map(s=>`<article class="sheet-card"><div class="sheet-card-top"><div class="file-icon">♫</div><span class="file-type">${s.file}</span></div><h3>${escapeHTML(s.title)}</h3><p>${escapeHTML(s.artist)}</p><div class="sheet-meta"><span>KEY · ${s.key}</span><button class="sheet-open" data-sheet="${s.id}">악보 열기 ↗</button></div></article>`).join("")||`<div class="empty-state">검색 결과가 없습니다.</div>`;
  $$("[data-sheet]").forEach(b=>b.addEventListener("click",()=>showToast("Google Drive 파일 링크를 API 응답에 연결하세요.")));
}
$("#sheetSearchBtn").addEventListener("click",searchSheets);
$("#sheetSearch").addEventListener("keydown",e=>{if(e.key==="Enter")searchSheets()});
function searchSheets(){
  if(USE_MOCK_DATA){renderSheets();return}
  const q=$("#sheetSearch").value.trim();
  fetch(`${API_BASE}/api/sheets/search?q=${encodeURIComponent(q)}`)
    .then(r=>{if(!r.ok)throw new Error("악보 검색에 실패했습니다.");return r.json()})
    .then(data=>{sheets.splice(0,sheets.length,...data);renderSheets()})
    .catch(err=>showToast(err.message));
}
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeSheetFilter=b.dataset.filter;renderSheets()}));

function openModal(mode){
  modalMode=mode;$("#modalBackdrop").classList.add("open");$("#modalBackdrop").setAttribute("aria-hidden","false");
  if(mode==="team"){
    $("#modalTitle").textContent="새 합주팀 만들기";
    $("#modalFields").innerHTML=`<div class="field"><label for="teamName">팀 이름</label><input id="teamName" name="name" required placeholder="예: Midnight Echo"></div><div class="field"><label for="teamGenre">장르</label><input id="teamGenre" name="genre" required placeholder="예: Alternative Rock"></div><div class="field"><label for="teamDesc">팀 소개</label><input id="teamDesc" name="description" placeholder="팀을 소개해주세요"></div><div class="field"><label for="teamCountInput">멤버 수</label><input id="teamCountInput" name="count" type="number" min="1" value="4" required></div>`;
  }else{
    $("#modalTitle").textContent="합주 일정 등록";
    $("#modalFields").innerHTML=`<div class="field"><label for="scheduleTeam">합주팀</label><select id="scheduleTeam" name="team" required>${teams.map(t=>`<option>${escapeHTML(t.name)}</option>`).join("")}</select></div><div class="field"><label for="scheduleDate">날짜</label><input id="scheduleDate" name="date" type="date" value="${selectedDate}" required></div><div class="field"><label for="scheduleStart">시작 시간</label><input id="scheduleStart" name="time" type="time" value="18:00" required></div><div class="field"><label for="scheduleEnd">종료 시간</label><input id="scheduleEnd" name="end" type="time" value="20:00" required></div><div class="field"><label for="schedulePlace">장소</label><input id="schedulePlace" name="place" required placeholder="합주실 / 장소"></div>`;
  }
}
function closeModal(){$("#modalBackdrop").classList.remove("open");$("#modalBackdrop").setAttribute("aria-hidden","true")}
$("#addTeamBtn").addEventListener("click",()=>openModal("team"));
$("#addScheduleBtn").addEventListener("click",()=>openModal("schedule"));
$("#modalClose").addEventListener("click",closeModal);$("#modalCancel").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
$("#modalForm").addEventListener("submit",e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());
  if(modalMode==="team"){
    teams.push({id:Date.now(),name:data.name,genre:data.genre,icon:"♫",members:["신"],count:Number(data.count),description:data.description||"새롭게 등록된 합주팀"});
    renderTeams();renderOverview();showToast("새 합주팀을 등록했습니다.");
  }else{
    if(data.end<=data.time){showToast("종료 시간은 시작 시간보다 늦어야 합니다.");return}
    schedules.push({id:Date.now(),...data,type:"rehearsal"});selectedDate=data.date;calendarDate=new Date(data.date+"T00:00:00");renderCalendar();renderOverview();showToast("합주 일정을 등록했습니다.");
  }
  closeModal();e.target.reset();
});

function init(){
  $("#todayLabel").textContent=new Date().toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric"});
  $("#teamSearch").addEventListener("input",renderTeams);
  renderOverview();renderTeams();renderCalendar();renderSheets();
}
document.addEventListener("DOMContentLoaded", function(e){
const loginBt = document.getElementById("login");
const signupBt= document.getElementById("signup");

loginBt.addEventListener("click",function(e){
        location.href="/login.html";
    })

signupBt.addEventListener("click", function(e){
        location.href="/signup.html";
    })

})



init();

// 백엔드 연동 예시(프로젝트 API 설계에 맞게 경로/필드명을 조정):
// GET    /api/teams                 팀 목록
// POST   /api/teams                 팀 생성
// GET    /api/rehearsals?from=&to=  기간별 합주 일정
// POST   /api/rehearsals            합주 일정 생성
// GET    /api/sheets/search?q=      Google Drive 악보 검색
