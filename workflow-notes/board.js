(()=>{
const board=document.getElementById('hermes-context');
if (!board) return;
board.onclick=async e=>{
 const button=e.target.closest('.wf-btn');if(!button)return;
 const node=button.previousElementSibling;
 try{await navigator.clipboard.writeText(node.textContent);button.textContent='已复制'}
 catch{const range=document.createRange();range.selectNodeContents(node);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);button.textContent=document.execCommand('copy')?'已复制':'已选中'}
 button.setAttribute('aria-live','polite');clearTimeout(button.resetText);button.resetText=setTimeout(()=>button.textContent='复制',1600);
};
})();
