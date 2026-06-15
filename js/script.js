

const gallery=document.getElementById("gallery");

const page=document.getElementById("bookPage");

const title=document.getElementById("title");

const img=document.getElementById("bigImage");

const content=document.getElementById("content");

const video=document.getElementById("video");
let currentIndex = 0;
data.forEach(item=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${item.image}">

<h3>${item.title}</h3>

`;

card.onclick = () => {

    gallery.style.display = "none";

    page.style.display = "block";

    showPage(data.indexOf(item));

};

gallery.appendChild(card);

});

document.getElementById("backBtn").onclick = () => {

    page.style.display = "none";

    gallery.style.display = "grid";

    document.body.style.backgroundImage = "url('backgrounds/home.jpg')";

    document.body.style.backgroundSize = "cover";

    document.body.style.backgroundPosition = "center";

};
function showPage(index){

    currentIndex=index;

    const item=data[index];
    document.body.style.backgroundImage = `url('${item.background}')`;
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";
document.body.style.backgroundRepeat = "no-repeat";
    page.style.animation = "none";

page.offsetHeight;

page.style.animation = "pageTurn 0.8s ease";

    title.innerText=item.title;

    img.src=item.image;

    content.innerText=item.content;

if (item.video && item.video !== "") {

    video.style.display = "block";

    video.src = item.video;

    video.load();

} else {

    video.style.display = "none";

}

}
document.getElementById("prevBtn").onclick=()=>{

    if(currentIndex>0){

        showPage(currentIndex-1);

    }

};
document.getElementById("nextBtn").onclick=()=>{

    if(currentIndex<data.length-1){

        showPage(currentIndex+1);

    }

};
const explore=document.querySelector(".explore-btn");

if(explore){

    explore.onclick=()=>{

        document.getElementById("gallery")

        .scrollIntoView({

            behavior:"smooth"

        });

    };

}