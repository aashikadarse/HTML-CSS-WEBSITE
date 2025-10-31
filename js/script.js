// console.log("Hello World");

// const myName="aa";
// console.log(myName)

// const h1=document.querySelector(".heading-primary");
// console.log(h1);

// h1.addEventListener('click',function(){
//   h1.textContent=myName;
//   h1.style.backgroundColor="red";
// });


// -----------------SET CURRENT YEAR--------------
const yearEl=document.querySelector(".year");
const currentYear= new Date().getFullYear();
yearEl.textContent=currentYear;

const btnNavEl=document.querySelector(".btn-mobile-nav");
const headerEl=document.querySelector(".header");
btnNavEl.addEventListener('click',function(){
  headerEl.classList.toggle("nav-open");
});


// -------------SMOOTH SCROLLING ANIMATION---------------

const allLinks=document.querySelectorAll('a:link');

allLinks.forEach(function(link){
  link.addEventListener('click', function(e){
    e.preventDefault();
    const href=link.getAttribute('href');
    
  //  ------scroll back to top------
    if(href ==='#') window.scrollTo({
        top:0,
        behavior:"smooth"
    });
    if(href!== "#" && href.startsWith('#')){
      const sectionEl=document.querySelector(href);
      sectionEl.scrollIntoView({behavior:"smooth"})
    }
      // console.log(href)

      // ----------close mobile navigation---------
      if(link.classList.contains('main-nav-link'))
        headerEl.classList.toggle("nav-open");

  });
});
