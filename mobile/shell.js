/* App-only: a Home button, since there is no browser back button. */
(function(){
  var b=document.createElement("button");
  b.id="homeBtn";
  function zh(){return document.documentElement.lang.indexOf("zh")===0;}
  function label(){b.textContent=zh()?"‹ 首页":"‹ Home";}
  b.onclick=function(){
    var inRoom=typeof G!=="undefined"&&G; /* multiplayer.html room state */
    if(inRoom&&!confirm(zh()
      ?(me.isHost?"你是房主，离开会结束所有人的这局游戏。确定离开？":"确定离开房间？")
      :(me.isHost?"You're the host, so leaving ends the game for everyone. Leave?":"Leave this room?")))return;
    location.href="index.html";
  };
  label();
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  document.body.appendChild(b);
})();
