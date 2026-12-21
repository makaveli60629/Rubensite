const el=id=>document.getElementById(id), menu=el('menu'), links=el('links')
function toggle(on){menu.setAttribute('aria-expanded',String(on));links.classList.toggle('open',on)}
menu.onclick=()=>toggle(!links.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggle(false);menu.focus()}})

const share=el('share')
const siteURL='https://chicagoland-realty-ruben.foamydhole16.chatgpt.site/'
for(const button of document.querySelectorAll('[data-qr]')){
  button.onclick=()=>{
    el('result').textContent=''
    share.showModal()
  }
}
share.querySelector('.close').onclick=()=>share.close()
share.onclick=e=>{
  if(e.target!==share)return
  const bounds=share.getBoundingClientRect()
  if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)share.close()
}
el('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(siteURL)
    el('result').textContent='Website link copied.'
  }catch{
    el('result').textContent=siteURL
    const range=document.createRange()
    range.selectNodeContents(el('result'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  }
}
