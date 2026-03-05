const tabMenu = document.querySelector(".tab-menu");

tabMenu.addEventListener("click", function(e) {
    if (!e.target.classList.contains("tab")) return;
    //만약에 이벤트 타겟에 tab클래스가 없으면 리턴하십시요.

    const tabId = e.target.dataset.tab;
    //이벤트 타겟이 될 경우 탭 아이디 불러오기

    setActiveTab(tabId);
});

function setActiveTab(tabId) {
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".content");
  
  // 탭 active 처리
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("active", tabs[i].dataset.tab === tabId);
  }
  
  // 콘텐츠 active 처리
  for (let j = 0; j < contents.length; j++) {
    contents[j].classList.toggle("active", contents[j].dataset.content === tabId);
}
};  


document.getElementsByClassName('memo-toggle')[0].addEventListener('click', function() {
    document.getElementsByClassName('dec')[0].classList.toggle('show');
});

document.getElementsByClassName('memo-toggle')[1].addEventListener('click', function() {
    document.getElementsByClassName('dec')[1].classList.toggle('show');
});

