const data = [
    {
        id:1,
        title:"card 1",
        dec:"설명 1"
    },
    {
        id:2,
        title:"card 2",
        dec:"설명 2"
    },
    {
        id:3,
        title:"card 3",
        dec:"설명 3"
    },
    {
        id:4,
        title:"card 4",
        dec:"설명 4"
    },
    {
        id:5,
        title:"card 5",
        dec:"설명 5"
    },
    {
        id:6,
        title:"card 6",
        dec:"설명 6"
    },
    {
        id:7,
        title:"card 7",
        dec:"설명 7"
    },
    {
        id:8,
        title:"card 8",
        dec:"설명 8"
    }
]

const container = document.getElementById("card-list");

function showCard(data){
    let html = "";

    for (let i = 0; i < data.length; i++) {
        html += `
        <div class="card-list">
            <h3>${data[i].title}</h3>
            <p>${data[i].dec}</p>
        </div>
        `;
    }

    container.innerHTML = html;
}

showCard(data);

//데이터 화면에 뿌리기!
//데이터 배열 생성, for문으로 div안에 카드 데이터 배열 불러옴.
//foreach,map으로 응용해보기
