# usage: python3 run.py script.js [w h] ; script.js = async body using page via evaluate steps separated by lines "@@shot name" / "@@wait ms"
import sys,asyncio,json
from playwright.async_api import async_playwright
async def main():
  src=open(sys.argv[1]).read(); w=int(sys.argv[2]) if len(sys.argv)>2 else 900; h=int(sys.argv[3]) if len(sys.argv)>3 else 600
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
    pg=await b.new_page(viewport={'width':w,'height':h})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append('console:'+m.text) if (m.type=='error' or 'YAW@' in m.text) else None)
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(6000)
    await pg.evaluate('''()=>{window.FFO=0;window.ff=(sec)=>{const rr=R.render,raf=window.requestAnimationFrame;R.render=()=>{};window.requestAnimationFrame=()=>0;let now=last*1000;try{for(let i=0;i<sec*30;i++){now+=33.3;loop(now)}}finally{R.render=rr;window.requestAnimationFrame=raf;last=performance.now()/1000}}}''')
    blocks=[];cur=[]
    for ln in src.split('\n'):
      if ln.startswith('@@'):
        if cur: blocks.append('\n'.join(cur)); cur=[]
        blocks.append(ln[2:])
      else: cur.append(ln)
    if cur: blocks.append('\n'.join(cur))
    for blk in blocks:
      blk=blk.strip()
      if not blk or blk=='-': continue
      if blk.startswith('shot '):
        n=blk.split()[1]; await pg.screenshot(path=f'/tmp/tt/{n}.png'); print('shot',n)
      elif blk.startswith('wait '):
        await pg.wait_for_timeout(int(blk.split()[1]))
      else:
        try:
          r=await pg.evaluate('async()=>{'+blk+'}'); 
          if r is not None: print('=>',json.dumps(r)[:1500])
        except Exception as e: print('EVALERR',str(e)[:600])
    print('ERRORS',errs[:25])
    await b.close()
asyncio.run(main())
