
var display=document.getElementById('p')
  var button =document.getElementById('clic')


var quotes =[
{ text: " Two things are infinite: the universe and human stupidity; and I'm not sure about the universe." ,author: "― Albert Einstein "  },
{  text :" “You know you're in love when you can't fall asleep because reality is finally better than your dreams.” " ,author: "― Dr. Seuss "},
{  text : "“In three words I can sum up everything I've learned about life: it goes on.” " ,author: "― Robert Frost "  },
{ text : "“If you tell the truth, you don't have to remember anything.”",author: "  ― Mark Twain " },
{ text : " “I am so clever that sometimes I don't understand a single word of what I am saying.”" ,author: "― Oscar Wilde, The Happy Prince and Other Stories "  },
];

function funquonts(){
    var rendomIndex=Math.floor(Math.random()*quotes.length);
    var quotetext=quotes[rendomIndex].text
    var quoteauthor=quotes[rendomIndex].author

document.getElementById('quote-pox').innerHTML=`<p>${quotetext}<p/> <p>${quoteauthor}<P/>`;

}
