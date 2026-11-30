(function(){
var YM=95877036,K='lr_cookies';
function get(){var m=document.cookie.match(/(?:^|; )lr_cookies=(yes|no)/);return m&&m[1]}
function set(v){var d=new Date();d.setFullYear(d.getFullYear()+1);document.cookie=K+'='+v+'; expires='+d.toUTCString()+'; path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}
function metrika(){
if(window.__ym)return;window.__ym=1;
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return}}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
window.ym(YM,'init',{webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
}
function banner(){
if(document.getElementById('ckb'))return;
var css=document.createElement('style');
css.textContent='#ckb{position:fixed;left:50%;bottom:16px;z-index:9999;width:max-content;max-width:calc(100vw - 24px);background:#fff;color:#171d29;border-radius:18px;box-shadow:0 18px 50px -10px rgba(20,33,58,.45),0 0 0 1px rgba(20,33,58,.06);font:500 12.5px/1.4 Manrope,system-ui,sans-serif;transform:translate(-50%,160%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}#ckb.on{transform:translate(-50%,0)}#ckb div{padding:10px 12px 10px 20px;display:flex;align-items:center;gap:18px;white-space:nowrap}#ckb p{margin:0}#ckb a{color:#c40a1a;text-decoration:underline;cursor:pointer}#ckb span{display:flex;gap:8px;flex:none}#ckb button{font:700 10.5px Unbounded,sans-serif;text-transform:uppercase;padding:10px 18px;border-radius:999px;cursor:pointer;transition:.2s;border:1.5px solid #c40a1a}#ckb .y{background:#c40a1a;color:#fff}#ckb .y:hover{background:#e0142a;border-color:#e0142a}#ckb .n{background:#fff;color:#c40a1a}#ckb .n:hover{background:#fdecee}@media(max-width:600px){#ckb{width:calc(100vw - 24px)}#ckb div{flex-direction:column;align-items:stretch;padding:12px;gap:10px;white-space:normal;text-align:center}#ckb span{width:100%}#ckb button{flex:1}}';
document.head.appendChild(css);
var b=document.createElement('div');b.id='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Файлы cookie');
b.innerHTML='<div><p>Мы используем cookie для удобной работы сайта. <a href="https://shtankogoat.github.io/legkovrace/polozhenie.html#pd" target="_blank" rel="noopener">Подробнее</a></p><span><button class="n" type="button">Отклонить</button><button class="y" type="button">Принять</button></span></div>';
document.body.appendChild(b);
requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('on')})});
function done(v){set(v);b.classList.remove('on');setTimeout(function(){b.remove()},500);if(v==='yes')metrika()}
b.querySelector('.y').onclick=function(){done('yes')};
b.querySelector('.n').onclick=function(){done('no')};
}
function link(){var f=document.querySelector('.fbot');if(!f)return;var a=document.createElement('a');a.href='#';a.textContent='Настройки cookie';a.onclick=function(e){e.preventDefault();banner()};var up=f.querySelector('.up');f.insertBefore(a,up||null)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',link);else link();
var c=get();
if(c==='yes')metrika();else if(!c){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner);else banner()}
})();
