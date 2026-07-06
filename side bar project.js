// let sidebar = document.querySelector ("#side-bar")
// let button = document.querySelector ("button")
// let toggleSwitch = document.querySelector ("label")
// let disappear = document.querySelectorAll(".writing")
// let h1 = document.querySelector("h1")
// let opened = true
// button.onclick= function sidebardis() {
//     if (opened === true){
//         disappear.forEach(function gg(f){
//            f.display="none"
//         });
//         sidebar.style.width = "50px";
        
//         opened= false
//        console.log("hello")
//     }
//         else {
//             disappear.forEach(function jj(k) {
//                 k.style.display="inline"
//             })
//             sidebar.style.width= "200px";
//              opened = true
//             console.log("hi")
//         }
//     }

let sidebar = document.querySelector("#side-bar");
let button = document.querySelector("button");
let disappear = document.querySelectorAll(".writing");
let opened = true;

button.onclick = function sidebardis() {
    if (opened === true) {
        disappear.forEach(el => el.style.display = "none");
        sidebar.style.width = "50px";
        opened = false;
        console.log("hello");
    } else {
        disappear.forEach(el => el.style.display = "inline"); // or "block"
        sidebar.style.width = "200px";
        opened = true;
        console.log("hi");
    }
};
