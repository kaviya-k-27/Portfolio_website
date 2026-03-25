const btn = document.getElementById("nav-button");
const menu = document.getElementById("mainul");

btn.onclick = () => {
  menu.classList.toggle("show");
};

//Upadate or set  Year
const date=document.getElementById("date");
date.innerText=new Date().getFullYear()+".";

//scroll on fixed navbar
const content = document.getElementById("navbar");
const stickyOffset = navbar.getBoundingClientRect().height;
const navLinks = document.getElementsByClassName("nav-items");
console.log("s"+stickyOffset);
window.addEventListener("scroll", function () {
  if (window.scrollY >= stickyOffset) {
    content.classList.add("sticky");
          for (let i = 0; i < navLinks.length; i++) {
               navLinks[i].style.color = "black";
          }
  } else {
    content.classList.remove("sticky");
       for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].style.color = "white"; 
}
  }
});

//windows.scrollTo
  // let arrows2=window.pageYOffset;
  // console.log("arrows2")
  //   console.log(arrows2);  


  //arrows
   let arrow=document.querySelector("footer button")
 window.addEventListener("scroll" ,function(){
    if(window.scrollY>=480){
      //  console.log("more")
    arrow.classList.add("showArrow");
  }
  else{
    //  console.log("less")
      arrow.classList.remove("showArrow");
  }
   });

   arrow.addEventListener("click", function () {
    window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


//windows.scrollTo

function scrollToSection(id) {
  const target = document.getElementById(id);
  const navbarHeight = document.querySelector(".navbar").offsetHeight;
   console.log("navbar : ",navbarHeight) //63
   console.log("id : " ,target.offsetTop)//1282 services ans=1219
  const pos = target.offsetTop - navbarHeight;
  window.scrollTo({
    top: pos,
    behavior: "smooth"
  });
}
  
//click the menu bar
const menubutton = document.getElementById("nav-button");
const menuList = document.getElementById("mainul");
const allItems = Array.from(menuList.querySelectorAll('.nav-items'));
console.log(allItems);
menubutton.addEventListener('click', () => {
  const visibleItems = allItems.slice(0, 4);
  console.log("1");
  console.log(visibleItems)
  visibleItems.forEach(item => {
    console.log(item);
    if (item.style.display === 'none' || item.style.display === '') {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
});

// service



document.addEventListener("DOMContentLoaded", () => {

  const images = [
    "p1.jpeg","p2.jpeg","p3.jpeg","p4.jpeg","p5.jpeg","p6.jpeg","p7.jpeg",
    "p8.png","p9.png","p10.png","p11.png","p12.png","p13.png","p14.png",
    "p15.png","p16.png","p17.png","p18.png","p19.png","p20.png",
    "p21.png","p22.png","p23.png","p24.png"
  ];

  // auto titles
  const titles = images.map((_, i) => `Project ${i + 1}`);

  let index = 0;

  const dotsContainer = document.querySelector(".dots");
  const imgElement = document.querySelector(".slider-img");
  const titleElement = document.querySelector("#title");

  function updateSlider() {
    imgElement.src = images[index];
    titleElement.textContent = titles[index];
    renderDots();
  }

  function renderDots() {
    dotsContainer.innerHTML = "";

    // ✅ show ALL dots (correct way)
    for (let i = 0; i < images.length; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");

      if (i === index) {
        dot.classList.add("active");
      }

      dot.addEventListener("click", () => {
        index = i;
        updateSlider();
      });

      dotsContainer.appendChild(dot);
    }
  }

  // auto slide
  setInterval(() => {
    index = (index + 1) % images.length;
    updateSlider();
  }, 3000);

  // first load
  updateSlider();

});




const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {

    // remove active from all
    cards.forEach(c => c.classList.remove("active"));

    // add active to clicked card
    card.classList.add("active");

  });
});