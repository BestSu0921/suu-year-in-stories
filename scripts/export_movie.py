"""Export the visual timeline of the film template. Requires Playwright and FFmpeg."""
import argparse
import base64
import os
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright


def export(source,output,member,fps,scale):
    from urllib.parse import urlencode
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
                             args=['--disable-background-timer-throttling','--disable-accelerated-2d-canvas'])
        p=b.new_page(offline=True,viewport={'width':390,'height':844})
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:print(m.text[:180]) if m.type=='error' else None)
        p.goto(source.resolve().as_uri()+'?'+urlencode(dict(render=1,scale=scale,member=member)))
        p.wait_for_function('window.ready && window.movie')
        seconds=p.evaluate('movie.lengthSeconds')
        print('Timeline',seconds,'seconds',flush=True)
        cmd=['ffmpeg','-nostdin','-loglevel','error','-n','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg',
             '-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-threads','3','-crf','16',
             '-pix_fmt','yuv420p','-movflags','+faststart',str(output)]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as ff:
            for i in range(0,seconds*fps,4):
                batch=p.evaluate("""async ([i,fps])=>{
                  const frames=[];
                  for(let k=i;k<Math.min(i+4,movie.lengthSeconds*fps);k++){
                    await movie.renderAt(k/fps);
                    frames.push(movie.canvas.toDataURL('image/jpeg',.97).split(',')[1]);
                  }
                  return frames;
                }""",[i,fps])
                if errors:raise RuntimeError(errors)
                for frame in batch:ff.stdin.write(base64.b64decode(frame))
                if i%(fps*4)==0:print(i//fps,'s',flush=True)
            ff.stdin.close()
            if ff.wait():raise RuntimeError('FFmpeg failed')
        b.close()


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path)
    cli.add_argument('-o','--output',type=Path,required=True)
    cli.add_argument('--member',default='full')
    cli.add_argument('--fps',type=int,choices=[24,30],default=30)
    cli.add_argument('--scale',type=int,choices=[1,2],default=2)
    args=cli.parse_args()
    if args.output.exists():cli.error('Choose a new output path')
    export(args.source,args.output,args.member,args.fps,args.scale)
