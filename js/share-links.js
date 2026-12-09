/* Share links (self-hosted, replaces ShareThis). The links themselves are plain HTML;
   this script only adds "Copy link" and the phone share sheet. No tracking, no external calls. */
(function(){
  function copy(text, btn){
    var done=function(){var o=btn.getAttribute('data-label')||btn.innerHTML;btn.setAttribute('data-label',o);btn.innerHTML='<span class="fa fa-check" aria-hidden="true"></span> Copied';setTimeout(function(){btn.innerHTML=o;},2000);};
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,function(){fallback();});}else{fallback();}
    function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.left='-9999px';document.body.appendChild(t);t.select();try{document.execCommand('copy');done();}catch(e){window.prompt('Copy this link:',text);}document.body.removeChild(t);}
  }
  function init(){
    var boxes=document.querySelectorAll('.share-links');
    for(var i=0;i<boxes.length;i++){
      (function(box){
        var url=box.getAttribute('data-url')||location.href, title=box.getAttribute('data-title')||document.title;
        var c=box.querySelector('.sh-copy'); if(c) c.addEventListener('click',function(){copy(url,c);});
        var n=box.querySelector('.sh-native');
        if(n){ if(navigator.share){ n.hidden=false; n.addEventListener('click',function(){navigator.share({title:title,url:url}).catch(function(){});}); } }
      })(boxes[i]);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
