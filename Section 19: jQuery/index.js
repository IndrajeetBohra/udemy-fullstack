// $ = jQuery (case sensitive)

// below format is used if the library is added inside the head tag instead of at the end of body

// $(document).ready(function () { jquery code here });

// selecting single or muliple elements same syntax
// $("button");
// $("h1");

// .css(single arg)         ---> gives the current value of css prop
// .css(two , args)         ---> changes that property
// $("h1").css("color", "red")

// separate css from js
// $("h1").addClass("big-title margin-50");
// $("h1").removeClass("margin-50");
// $("h1").hasClass("big-title");       returns true or false

//  .addClass .removeClass  .hasClass

// manipulating TEXT in jQuery
// $("h1").text("bye");
// $("button").html("<em>Hey</em>");

// manipulating attributes
// console.log($("img").attr("src"));               ---> gets the attribute
// $("a").attr("href", "https://www.yahoo.com");    ---> set the attribute

// class is also html attribute
// $("h1").attr("class");

// Adding event listeners with jQuery
// $("h1").click(function () {
//   $("h1").css("color", "purple");
// });

// same syntax for adding eventlistener to multiple elements
// $("button").click(function () {
//   $("h1").css("color", "purple");
// });

// keypress is deprecated
// $(document).keydown(function (event) {
//   $("h1").text(event.key);
// });

// on method is prefered to read text as the user types
// $("h1").on("mouseover", function () {
//   $("h1").css("color", "purple");
// });

// adding removing elements with jQuery
// $("h1").before("<button>NEW</button>");
// $("h1").after("<button>NEW</button>");
// $("h1").prepend("<button>NEW</button>");     inside the h1 before the content
// $("h1").append("<button>NEW</button>");      inside the h1 but after the content
// $("button").remove();                        removes all buttons

// common ANIMATIONS in jQuery
// .hide .show .toggle(bwten hide and show)
// .fadeOut .fadeIn .fadeToggle
// .slideUp .slideDown .slideToggle
// $("button").on("click", function () {
//   $("h1").slideToggle();
// });

// custom animation using CSS
// $("button").on("click", function () {
//   $("h1").animate({ opacity: 0.5 }); // can only put numeric values and property that use nums
// });

// chaining animations
$("button").on("click", function () {
  $("h1").slideUp().slideDown().animate({ opacity: 0.5 });
});
