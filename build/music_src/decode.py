import re,base64,subprocess,numpy as np,os,sys,json
from concurrent.futures import ThreadPoolExecutor
NAMES={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'Gb':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def dec(args):
    inst,name,b64=args
    m=re.match(r'([A-G]b?)(-?\d)',name);midi=NAMES[m.group(1)]+12*(int(m.group(2))+1)
    if midi<24 or midi>100:return
    out=f'/tmp/mz/s/{inst}/{midi}.npy'
    if os.path.exists(out):return
    p=subprocess.run(['ffmpeg','-v','quiet','-i','-','-f','f32le','-ac','1','-ar','44100','-'],input=base64.b64decode(b64),capture_output=True)
    np.save(out,np.frombuffer(p.stdout,dtype=np.float32))
INSTS="koto shakuhachi shamisen pan_flute flute dulcimer fiddle taiko_drum woodblock timpani orchestral_harp tubular_bells string_ensemble_1 pizzicato_strings choir_aahs synth_strings_1 pad_2_warm lead_2_sawtooth acoustic_bass synth_bass_1 sitar banjo tinkle_bell reverse_cymbal brass_section french_horn tremolo_strings cello contrabass violin trombone string_ensemble_2 synth_strings_2 orchestra_hit".split()
os.makedirs('/tmp/sf',exist_ok=True)
for i in INSTS:
    if not os.path.exists(f'/tmp/sf/{i}.js'):
        subprocess.run(['curl','-s','-o',f'/tmp/sf/{i}.js',f'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/{i}-mp3.js'],check=True)
jobs=[]
for f in sorted(os.listdir('/tmp/sf')):
    inst=f[:-3];os.makedirs(f'/tmp/mz/s/{inst}',exist_ok=True)
    t=open('/tmp/sf/'+f).read()
    for name,b in re.findall(r'"([A-G]b?-?\d)":\s*"data:audio/mp3;base64,([^"]+)"',t):jobs.append((inst,name,b))
with ThreadPoolExecutor(16) as ex:list(ex.map(dec,jobs))
print(len(jobs))
