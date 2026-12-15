# Test hors écran du jeu (Playwright + Chromium, sans fenêtre). Préparer d'abord la copie : bash dev/prep_test.sh
# usage : python dev/hors_ecran.py <dossier_copie> script.js [--tel] [--w 900 --h 600]
# script.js : blocs JS (corps de fonction async, « return » pour afficher) séparés par des lignes @@wait ms / @@shot nom / @@-
# Captures : <dossier_copie>/captures/<nom>.png ; à la fin : erreurs de la page et contenu du cadre d'erreur du jeu.
import sys,asyncio,json,os,threading,http.server,functools
sys.stdout.reconfigure(encoding="utf-8")
from playwright.async_api import async_playwright
D=sys.argv[1];SRC=open(sys.argv[2],encoding='utf-8').read();TEL='--tel' in sys.argv
W=int(sys.argv[sys.argv.index('--w')+1]) if '--w' in sys.argv else 900;H=int(sys.argv[sys.argv.index('--h')+1]) if '--h' in sys.argv else 600
CAP=os.path.join(D,'captures');os.makedirs(CAP,exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));PORT=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
    ctx=await b.new_context(**p.devices['Galaxy S9+']) if TEL else await b.new_context(viewport={'width':W,'height':H})
    pg=await ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(f'http://127.0.0.1:{PORT}/index.html')
    ok=await pg.evaluate('''async()=>await new Promise(r=>{const t0=Date.now();const iv=setInterval(()=>{if(typeof pl!=='undefined'&&typeof SV!=='undefined'&&document.querySelector('#acts')){clearInterval(iv);r(true)}else if(Date.now()-t0>90000){clearInterval(iv);r(false)}},500)})''')
    print('jeu chargé' if ok else 'JEU PAS CHARGÉ');await pg.wait_for_timeout(4000)
    await pg.evaluate('''()=>{window.ff=(sec)=>{const rr=R.render,raf=window.requestAnimationFrame;R.render=()=>{};window.requestAnimationFrame=()=>0;let now=last*1000;try{for(let i=0;i<sec*30;i++){now+=33.3;loop(now)}}finally{R.render=rr;window.requestAnimationFrame=raf;last=performance.now()/1000}}}''')
    blocks=[];cur=[]
    for ln in SRC.split('\n'):
      if ln.startswith('@@'):
        if cur:blocks.append('\n'.join(cur));cur=[]
        blocks.append(ln[2:])
      else:cur.append(ln)
    if cur:blocks.append('\n'.join(cur))
    for blk in blocks:
      blk=blk.strip()
      if not blk or blk=='-':continue
      if blk.startswith('shot '):
        n=blk.split()[1];await pg.screenshot(path=os.path.join(CAP,n+'.png'));print('capture',os.path.join(CAP,n+'.png'))
      elif blk.startswith('wait '):await pg.wait_for_timeout(int(blk.split()[1]))
      else:
        try:
          r=await pg.evaluate('async()=>{'+blk+'}')
          if r is not None:print('=>',json.dumps(r,ensure_ascii=False)[:2000])
        except Exception as e:print('ERREUR JS',str(e)[:600])
    eb=await pg.evaluate("()=>{const e=document.getElementById('errBox');return e&&e.textContent}")
    print('ERREURS',errs[:20],'| cadre :',eb)
    await b.close()
asyncio.run(main());srv.shutdown()
