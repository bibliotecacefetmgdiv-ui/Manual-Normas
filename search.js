
function highlightTerm(term) {
  // remover destaques anteriores
  document.querySelectorAll('.highlight').forEach(function(el){
    el.outerHTML = el.innerText;
  });
  if (!term) return;

  let regex = new RegExp(term, "gi");
  let walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT, null);
  let nodes = [];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(node){
    if(node.nodeValue.match(regex)){
      let span = document.createElement('span');
      span.innerHTML = node.nodeValue.replace(regex, function(m){return '<mark class="highlight">'+m+'</mark>'});
      node.parentNode.replaceChild(span, node);
    }
  });
}

function searchHandler(){
  let term = document.getElementById('searchBox').value.trim();
  highlightTerm(term);
}
