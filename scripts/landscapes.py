"""Self-contained vector plates used when local studio illustrations are absent."""
from math import sin
from random import Random


def scene(theme, part):
    rng = Random(theme + part)
    night = theme == 'cinema' and part not in ('-sea', '-dawn', '-coast', '-3')
    palettes = {
        'bloom': ('#fff7d9', '#eeaa8a', '#456747', '#213934'),
        'breeze': ('#73bebc', '#fff8d7', '#419588', '#205267'),
        'reel': ('#c44839', '#ffc670', '#904037', '#25202b'),
        'memory': ('#373969', '#d599a9', '#514480', '#111c41'),
        'vault': ('#bbaee9', '#fcf1de', '#8f8ace', '#395583'),
        'form': ('#aad8ef', '#fcf9e5', '#5188c2', '#163251'),
    }
    a,b,d,e = ('#0d1933','#446882','#244560','#111e32') if night else palettes.get(
        theme, ('#92cace','#ffd595','#5296a3','#163749'))
    out = [f'''<svg xmlns="http://www.w3.org/2000/svg" width="941" height="1672" viewBox="0 0 941 1672">
    <defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="{a}"/><stop offset=".62" stop-color="{b}"/><stop offset="1" stop-color="{d}"/></linearGradient></defs>
    <path fill="url(#s)" d="M0 0H941V1672H0Z"/>''']
    def path(col, shape):
        out.append(f'<path fill="{col}" d="{shape}"/>')
    def dot(x,y,r,col):
        out.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>')
    sun = rng.randint(240,740)
    dot(sun, rng.randint(500,780), 125 if night else 180, '#fff1c1')
    for i in range(42):
        x,y=rng.randrange(941),rng.randrange(900)
        if night:
            dot(x,y,1+i%3,'#fff8dc')
        else:
            path('#ffffff55',f'M{x} {y}q45 -14 100 0q-35 3 -100 0')
    for i,col in enumerate([d,e,d,e]):
        start=rng.random()*6
        points=' '.join(f'{x},{int(855+i*110+sin(x/138+start)*100+sin(x/46)*25)}' for x in range(-20,991,20))
        out.append(f'<polygon fill="{col}" points="0,1672 {points} 960,1672"/>')
    if theme in ('form','diorama','memory'):
        for x in range(0,1000,94):
            y=rng.randrange(760,1280)
            path(e,f'M{x} {y}h90v980h-90Z')
            path(d,f'M{x} {y}l30 20v980l-30 -20Z')
            for j in range(y+38,1550,46):
                path('#ffe6a9',f'M{x+45} {j}h25v8h-25Z')
    elif theme == 'bloom':
        for i in range(21):
            x,y=rng.randrange(941),rng.randrange(855,1650)
            path(d,f'M{x} {y}l55 880h14Z')
            for angle in range(0,360,60):
                out.append(f'<ellipse cx="{x}" cy="{y-45}" rx="26" ry="55" transform="rotate({angle} {x} {y})" fill="{["#f18362","#fff2c9","#fdbb89"][i%3]}"/>')
            dot(x,y,18,'#f8c661')
    else:
        path(d,'M0 1150Q300 1090 941 1160V1672H0Z')
        for i in range(85):
            x,y=rng.randrange(941),rng.randrange(1160,1672)
            path('#ffedb58c',f'M{x} {y}h{rng.randrange(12,120)}v3h-50Z')
        if night:
            path(e,'M0 1060H941V1090H0Z')
            for x in range(0,950,140):
                path(e,f'M{x} 1080h23v180h-23Z')
            if part in ('-station','-platform','-cabin'):
                path(e,'M0 0H941V90L0 355ZM0 0H80V1400H0ZM0 1300L941 1150V1672H0Z')
                for x in range(120,940,220):
                    path(e,f'M{x} 0h15v{1260-x//9}h-15Z')
                    dot(x+14,388-x//5,17,'#ffdc8e')
        else:
            path('#fff4ca','M584 1270l-120 26h200ZM573 1260v-146l-88 146ZM585 1260h62l-62 -106Z')
            path(e,'M456 1300h210l-36 22H490Z')
    out.append('</svg>')
    return ''.join(out)
