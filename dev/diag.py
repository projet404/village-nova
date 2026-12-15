# Lit les diagnostics envoyés par le bouton « 🐞 Envoyer un diagnostic » (diag.js) et les résume.
# Usage : python dev/diag.py [dossier_de_sortie]   (captures d'écran enregistrées en .jpg dans ce dossier)
import json, sys, math, base64, os, urllib.request
URL = 'https://nova-jeu-default-rtdb.europe-west1.firebasedatabase.app/diag'
out = sys.argv[1] if len(sys.argv) > 1 else '.'
os.makedirs(out, exist_ok=True)
top = json.load(urllib.request.urlopen(URL + '.json?shallow=true')) or {}
def num(v):
    try: return float(v)
    except: return v
for uid in top:
    if uid == '_req': continue
    envs = json.load(urllib.request.urlopen(f'{URL}/{uid}.json')) or {}
    for k, e in sorted(envs.items()):
        if e.get('crash'):  # boîte noire (boitenoire.js, v195)
            print(f"\n=== PLANTAGE / RELANCE  appareil {uid} ({e.get('p')}) envoi {k} v{e.get('v')}")
            for c in json.loads(e.get('L') or '[]'):
                print(f"  {'relance : '+c['relance'] if c.get('relance') else 'page fermée toute seule'} · v{c.get('v')} low={c.get('low')} joué {(c.get('last',0)-c.get('t0',0))//60000} min · mémoire {c.get('heap')}/{c.get('lim')} Mo · géom {c.get('geo')} tex {c.get('tex')} objets {c.get('obj')} · {c.get('fps')} img/s · {c.get('zone')} ({c.get('x')},{c.get('z')}) · copains {c.get('copains')}")
                if c.get('cache'): print(f"    page cachée {(c.get('last',0)-c['cache'])//1000 if c.get('last',0)>c['cache'] else 0} s avant la dernière note (v213)")
                print(f"    {c.get('ua')}")
                for h in c.get('h', []): print('    ', h)
            continue
        print(f"\n=== appareil {uid} envoi {k} v{e.get('v')} low={e.get('low')} écran {e.get('scr')} req {e.get('req')}\n    {e.get('ua')}")
        for i, s in enumerate(e.get('shots', [])):
            open(os.path.join(out, f'{uid}_{k}_{i}.jpg'), 'wb').write(base64.b64decode(s.split(',', 1)[1]))
        F = [l.split(',') for l in (e.get('F') or '').split('\n') if l]
        dts = [float(l[1]) for l in F]
        if dts:
            dts2 = sorted(dts)
            print(f"  images: {len(F)}  dt médian {dts2[len(dts2)//2]:.0f} ms  max {dts2[-1]:.0f}  >60ms: {sum(d>60 for d in dts)}  >120ms: {sum(d>120 for d in dts)}")
        # sauts de ma position / de la caméra
        jm = jc = 0
        for a, b in zip(F, F[1:]):
            dt = max(1e-3, float(b[1]) / 1000)
            vm = math.hypot(float(b[2]) - float(a[2]), float(b[4]) - float(a[4])) / dt
            vc = math.hypot(float(b[8]) - float(a[8]), float(b[10]) - float(a[10])) / dt
            if vm > 15: jm += 1
            if vc > 15: jc += 1
        print(f"  images où Nova va à plus de 15 m/s : {jm} ; caméra : {jc}")
        # copies
        cop = {}
        for l in F:
            s = ','.join(l).split('|')[1:]
            t = float(l[0]); dt = float(l[1]) / 1000
            for c in s:
                f = c.split(',')
                cop.setdefault(f[0], []).append((t, dt, *map(num, f[1:])))
        for cid, L in cop.items():
            sp = []; back = 0
            for a, b in zip(L, L[1:]):
                dt = max(1e-3, b[1])
                dx, dz = b[2] - a[2], b[4] - a[4]
                v = math.hypot(dx, dz) / dt; sp.append(v)
                if v > .5 and (dx * math.sin(b[5]) + dz * math.cos(b[5])) / (v * dt) < -.5: back += 1
            sp2 = sorted(sp) or [0]
            print(f"  copie {cid}: {len(L)} images, vitesse médiane {sp2[len(sp2)//2]:.1f} m/s, max {sp2[-1]:.1f}, >20 m/s : {sum(v>20 for v in sp)}, à reculons : {back}")
        P = [l.split(',') for l in (e.get('P') or '').split('\n') if l]
        if P:
            lag = sorted(float(p[0]) - float(p[2]) for p in P if float(p[2]))
            gaps = [float(b[0]) - float(a[0]) for a, b in zip(P, P[1:]) if a[1] == b[1]]
            print(f"  paquets reçus : {len(P)}, retard (arrivée - envoi, horloges différentes) min {lag[0]:.0f} médian {lag[len(lag)//2]:.0f} max {lag[-1]:.0f} ms ; plus grand trou {max(gaps or [0]):.0f} ms")
        if e.get('E'): print('  erreurs :', e['E'][:600])
        if e.get('EV'):
            print('  journal (connexions) :')
            for d, m in json.loads(e['EV'])[-40:]: print('    ', d, m)
