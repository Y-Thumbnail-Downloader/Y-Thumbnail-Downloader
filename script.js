// ===============================
// YouTube Thumbnail Downloader
// Version 2 - Part 1
// ===============================

const input = document.getElementById("url");
const image = document.getElementById("thumbnail");

const maxBtn = document.getElementById("maxBtn");
const hqBtn = document.getElementById("hqBtn");
const mqBtn = document.getElementById("mqBtn");
const sdBtn = document.getElementById("sdBtn");
const defaultBtn = document.getElementById("defaultBtn");

let videoID = "";

// Extract Video ID
function getVideoId(url){

    const reg =
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([^&?/]+)/;

    const match = url.match(reg);

    return match ? match[1] : null;

}

// Main Function
function getThumbnail(){

    const url = input.value.trim();

    if(url===""){

        alert("Please enter YouTube URL");

        return;

    }

    videoID = getVideoId(url);

    if(!videoID){

        alert("Invalid YouTube URL");

        return;

    }

    image.src =
    `https://img.youtube.com/vi/${videoID}/maxresdefault.jpg`;

}function downloadImage(quality){

    if(videoID===""){

        alert("Paste YouTube URL First");

        return;

    }

    let imageURL="";

    switch(quality){

        case "max":
        imageURL=`https://img.youtube.com/vi/${videoID}/maxresdefault.jpg`;
        break;

        case "hq":
        imageURL=`https://img.youtube.com/vi/${videoID}/hqdefault.jpg`;
        break;

        case "mq":
        imageURL=`https://img.youtube.com/vi/${videoID}/mqdefault.jpg`;
        break;

        case "sd":
        imageURL=`https://img.youtube.com/vi/${videoID}/sddefault.jpg`;
        break;

        default:
        imageURL=`https://img.youtube.com/vi/${videoID}/default.jpg`;

    }

    window.open(imageURL,"_blank");

}

maxBtn.onclick=()=>downloadImage("max");

hqBtn.onclick=()=>downloadImage("hq");

mqBtn.onclick=()=>downloadImage("mq");

sdBtn.onclick=()=>downloadImage("sd");

defaultBtn.onclick=()=>downloadImage("default");// ===============================
// Extra Features
// ===============================

// Enter key support
input.addEventListener("keypress", function(e){

    if(e.key==="Enter"){
        getThumbnail();
    }

});

// Copy Thumbnail URL
function copyThumbnailURL(){

    if(videoID===""){

        alert("Please paste YouTube URL first.");

        return;

    }

    const url =
    `https://img.youtube.com/vi/${videoID}/maxresdefault.jpg`;

    navigator.clipboard.writeText(url);

    alert("Thumbnail URL Copied!");

}