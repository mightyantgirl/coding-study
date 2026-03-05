
let menu = [
  {
    title : "notion",
    date : "",
    subTitle1 : "",
    sparkle: false,
    strike: false,
  },
  {
    title : "project",
    date : "",
    subTitle1 : "",
    sparkle: false,
    strike: false,
  },
  {
    title : "pub study",
    date : "2026.03.01~",
    type : "js",
    subTitle1 : "8week study",

    sparkle: true,
    strike: false,
  },
  {
    title : "kimbug HTML/SCSS/Javascript",
    date : "2026.03.03 ~",
    type : "js",
    subTitle1 : "김버그의 UI개발 부트캠프",
    sparkle: true,
    strike: false,
  },
  {
    title : "coding angma",
    date : "2026.02.13 ~",
    type : "js",
    subTitle1 : "왕초보/중급 JavaScript",
    sparkle: true,
    strike: false,
  },
  {
    title : "coding apple",
    date : "2026.01.31 ~",
    type : "js",
    subTitle1 : "JavaScript 입문과 웹 UI개발",
    sparkle: true,
    strike: false,
  },
  {
    title : "coding apple",
    date : "2024.03.09 ~",
    type : "vue",
    subTitle1 : "인스타그램을 만들며 배워보는 Vue.js",
    sparkle: false,
    strike: true,
  },
  {
    title : "nomadcoders",
    date : "2024.03.27 ~",
    subTitle1 : "자바 스크립트 클론코딩",
    sparkle: false,
    strike: true,
  },
];

let cardLink = [
  {
    id: "notion",
    link : "",
    linkTitle : "",
  },
  // {
  //   id: "project",
  //   link : "./project/mbti/index.html",
  //   linkTitle : "🎨 MBTI별 좋아하는 컬러",
  // },
  {
    id: "project",
    link : "./project/songmuwikii/index.html",
    linkTitle : "📂 송무위키",
  },
  {
    id: "project",
    link : "./project/pomodoro/index.html",
    linkTitle : "⏰ 뽀모도로",
  },
  {
    id: "project",
    link : "./toy_project/01_register/index.html",
    linkTitle : "📒 유효성 검사 회원가입",
  },
  {
    id: "project",
    link : "./toy_project/02_note/index.html",
    linkTitle : "📋 간단 노트앱",
  },
  {
    id: "pub study",
    type: "js",
    link : "./pubstudy/week1/index.html",
    linkTitle : "🗓 week 1 : DOM 인터랙션 기본기",
    daywork : [
      {title: "day1", link:"./pubstudy/week1/day1/index.html"},
      {title: "day2", link:"./pubstudy/week1/day2/index.html"},
      {title: "day3", link:"./pubstudy/week1/day3/index.html"},
      {title: "day4", link:"./pubstudy/week1/day4/index.html"},
  ]
  },
  {
    id: "kimbug HTML/SCSS/Javascript",
    type: "js",
    link : "https://www.notion.so/UI-311292c0de5c807d91f6e6841f731ede?source=copy_link",
    linkTitle : "🐞 notion",
  },
    {
    id: "kimbug HTML/SCSS/Javascript",
    type: "js",
    link : "https://github.com/mightyantgirl/tomorrow-house",
    linkTitle : "🛠 git",
  },
  {
    id: "coding angma",
    type: "js",
    link : "https://www.notion.so/codingangma-306292c0de5c8078bec3ef2103c9d862?source=copy_link",
    linkTitle : "😈 왕초보 자바스크립트",
  },
  {
    id: "coding angma",
    type: "js",
    link : "https://www.notion.so/codingangma-js-311292c0de5c80018c44ea17084bb2f7?source=copy_link",
    linkTitle : "😈 중급 자바스크립트",
  },
  {
    id: "coding apple",
    type: "js",
    link : "./js/01/index.html",
    linkTitle : "📘 JS 기초",
  },
  {
    id: "coding apple",
    type: "vue",
    link : "./vue/index.html",
    linkTitle : "🟢 Vue 프로젝트",
  },
  {
    id: "nomadcoders",
    link : "./clone/01/index.html",
    linkTitle : " 1️⃣ 바닐라js로 크롬앱 만들기 ",
  },
  {
    id: "nomadcoders",
    link : "./clone/02/index.html",
    linkTitle : " 2️⃣ 바닐라js로 드로잉 앱 만들기 ",
  },
]
//같은 반복문 안에 쓰이는 배열안의 데이터의 갯수가 같아야 정상 작동 됨. 다를 경우 오류. 빈 배열이라도 넣어야함!


//카드 내용
let subTitle1 = [];
let link = [];
let linkTitle = [];
let title = [];
let date = [];

let menuHTML = '';
for (let i = 0; i < menu.length; i++){
  title.push(menu[i].title);
  date.push(menu[i].date);
  subTitle1.push(menu[i].subTitle1);
  // link.push(menu[i].link);
  // linkTitle.push(menu[i].linkTitle);
  //각 변수 안에 데이터 push

  // 각 메뉴에 대한 하위 요소로 링크 추가
  let subLinksHTML = '';
  for (let j = 0; j < cardLink.length; j++) {
    if (
      cardLink[j].id === menu[i].title &&
      cardLink[j].type === menu[i].type
    ) {
      //조건문을 써서 id와 title이 같으면 포함시키는거임!! ㅜㅜ 헐 이런생각 어띃개하지 id까진 생각했는데 조건문 쓰는 생각은 못햇다..
      let dayworkHTML = '';

      if (cardLink[j].daywork) {
        for (let k = 0; k < cardLink[j].daywork.length; k++) {
          dayworkHTML += `
          <a href="${cardLink[j].daywork[k].link}" target="_blank">
            <p class="sub_title_style_2">
              ${cardLink[j].daywork[k].title}
            </p>
          </a>
          `;
        }
      }
      
      subLinksHTML += `
      <div class="sub">
        <a id="link" href="${cardLink[j].link}" target="_blank">
          ${cardLink[j].linkTitle}
        </a>
        ${dayworkHTML}
      </div>
    `;
    }
  }

  menuHTML +=`
    <div class="menu">
      <span class="main ${menu[i].strike ? 'line-through' : ''}">
        ${menu[i].title}
        ${menu[i].sparkle ? '<span class="sparkle-dot"></span>' : ''}
      </span>
      <div class="sub_div">
        <div class="sub_title">
          <p class="sub_title_style">${menu[i].subTitle1}</p>
          <p class="sub_title_style_2">${menu[i].date}</p>
        </div>
        ${subLinksHTML}
      </div>
    </div>
  `;
}
//기절이다 기절
//메뉴 배열에 strike: true/false 넣고 HTML 생성할 때 조건으로 처리하는 방식

let notion = `
<div class="notion">
<div id="nav_title">📋 notion</div>
    <div class="tag">
        <a id="tag_link" href="https://scythe-guanaco-113.notion.site/01-HTML-9dd3714b2d3c495e98d07d8b9f1c24db?pvs=4" target="_blank"><span id="html" class="nav">html</a></span>
        <a id="tag_link" href="https://scythe-guanaco-113.notion.site/02-CSS-00843eb220f44c69ad5d4da8920df7cf?pvs=4" target="_blank"><span id="css" class="nav">css</a></span>
        <a id="tag_link" href="https://scythe-guanaco-113.notion.site/03-Jscript-5fd3d7fe85674b119db184effd0645f9?pvs=4" target="_blank"><span id="js" class="nav">js</a></span>
        <a id="tag_link" href="https://scythe-guanaco-113.notion.site/01-vue-aa86c35a0cfc4b229cadcd03ba34339d?pvs=4" target="_blank"><span id="vue" class="nav">vue</a></span>
        <a id="tag_link" href="https://www.notion.so/js-f6c4e3e1aee249408182bbb811ec697f?pvs=4" target="_blank"><span id="toy" class="nav">toy project</a></span>
    </div>
</div>`;


document.querySelector('#menu_section').innerHTML = menuHTML;
document.querySelector('#menu_section .menu').innerHTML = notion;
