from comp import *
def build(sp):
    th=Theory(sp['tonic'],sp['mode']); seed=sp['seed']
    form=sp['form']; tmpl=FORMS[form]
    bars=sum(n for _,n in tmpl)
    S=Song(sp['bpm'],bars,seed=seed)
    progA=sp['progA']; progB=sp.get('progB',progA)
    fast=sp.get('fast',True)
    c=sp.get('center',72)
    melA=gen_melody(seed,th,progA,fast,c,c-9,c+12)
    melB=gen_melody(seed+7,th,progB,fast,c+3,c-5,c+15)
    melS=gen_melody(seed+13,th,progA,False,c-5,c-12,c+7)
    L1,L1s=sp['lead']; L2,L2s=sp.get('lead2',sp['lead']); AR=sp.get('arp','dulcimer'); DS=sp.get('drums','house'); BS=sp.get('bass',('pump','sub'))
    PAD=sp.get('pad','saw'); PERC=sp.get('perc',True); lvl=sp.get('lvl',{})
    b0=0
    for sec,n in tmpl:
        prog=progB if sec in ('B','C') else progA
        L=lambda k,d=1.0:lvl.get(k,d)
        if sec=='intro':
            cut=lambda b,s,n=n:300*2**(5*(b*16+s)/(n*16))
            if DS and form not in ('calm','ambient'): drums(S,b0,n,DS,.8*L('dr'),True,cut=cut,hats_only=(form=='battle'))
            arp(S,th,b0,n,prog,AR,sp.get('pat',[0,2,1,3,2,4,3,1]),c-12,4 if form!='ambient' else 2,.42*L('arp'),.15,.2)
            if PAD: pads(S,th,b0,n,prog,.6*L('pad'),c-12,PAD)
            if form in ('boss','battle'):
                S.add('fx',riser(S.bar*min(2,n)),S.at(b0+n-min(2,n)),0,.6,0.1)
            if sp.get('gong'): S.add('fx',gong_big(),S.at(b0),0,.8,.3)
            gliss(S,th,S.at(b0+n)-.5,'koto',c-12,c+12,False,.45,.5)
        elif sec in ('A','B','A2','C'):
            mel=melA if sec in('A','A2') else melB
            inst,sty=(L1,L1s) if sec in('A','C') else (L2,L2s)
            if sec=='A2': inst,sty=sp.get('lead3',(L1,L1s))
            for rep in range(n//8):
                play_mel(S,mel,b0+rep*8,inst,sty,th,.9*L('lead'),0.0,.25,0 if sec!='C' else 1)
                if sec in('A2','C') or (sec=='B' and sp.get('dbl')):
                    play_mel(S,mel,b0+rep*8,sp.get('dblinst','koto'),'zheng',th,.35*L('lead'),-.35,.25,-1,bus='inst',vel=.7)
            if DS: drums(S,b0,n,DS,L('dr'),True,swing=sp.get('swing',0))
            if BS: bassline(S,th,b0,n,prog,BS[0],BS[1],L('bass'),sp.get('bcut',700))
            arp(S,th,b0,n,prog,AR,sp.get('pat',[0,2,1,3,2,4,3,1]),c-12,4 if form not in('ambient',) else 2,.32*L('arp'),.3,.2)
            if PAD and sec!='A': pads(S,th,b0,n,prog,.5*L('pad'),c-12,PAD)
            if PERC:
                S.add('fx',crash(),S.at(b0),0,.5,.25)
                if form in('battle','boss','calm'):
                    for b in range(n):
                        for s in (6,14) if form!='calm' else (14,):
                            S.add('inst',inst_note('woodblock',76 if s==6 else 79,.1,.6,rel=.05),S.at(b0+b,s),.4,.35*L('perc'),.1)
                if form in('battle','boss'): S.add('fx',gong_small(),S.at(b0),.3,.6*L('perc'),.3)
        elif sec=='break':
            if PAD: pads(S,th,b0,n,prog,.8*L('pad'),c-12,PAD,cut=1500)
            play_mel(S,melS[:len([x for x in melS if x[0]<n])],b0,'koto','zheng',th,.9*L('lead'),0,.35,0,bus='inst',tremolo=True)
            if form in('battle','boss'):
                drums(S,b0,n,'taiko' if form=='boss' else DS,.55*L('dr'),False,kick_on=(form=='boss'),hats_only=(form!='boss'))
                S.add('fx',riser(S.bar*2),S.at(b0+n-2),0,.8,.15)
                S.add('fx',revcym(1,S.bar),S.at(b0+n)-S.bar*1+0.0 if False else S.at(b0+n-1),0,.7,.1)
            if form=='boss' and sp.get('choir'): pads(S,th,b0,n,prog,.6,c-12,'choir_aahs')
        elif sec=='drop':
            S.add('fx',impact(),S.at(b0),0,.9,.2); S.add('fx',crash(),S.at(b0),0,.7,.3)
            gliss(S,th,S.at(b0)-0.0,'koto',c,c+24,True,.5,.45)
            for rep in range(n//8):
                play_mel(S,melA,b0+rep*8,L1,L1s,th,.85*L('lead'),0,.22,1 if sp.get('drop_up',True) else 0)
                play_mel(S,melA,b0+rep*8,sp.get('synlead','lead_2_sawtooth'),'synth',th,.38*L('syn'),0,.15,0,bus='lead2',vel=.8)
            drums(S,b0,n,sp.get('dropdrums',DS),1.05*L('dr'),True)
            if BS: bassline(S,th,b0,n,prog,sp.get('dropbass',BS[0]),'reese' if form in('boss',) or sp.get('reese') else BS[1],1.1*L('bass'),sp.get('bcut',700)*1.3)
            arp(S,th,b0,n,prog,'syn',sp.get('pat',[0,2,1,3,2,4,3,1]),c,4,.3*L('arp'),.2,.15)
            if PAD: pads(S,th,b0,n,prog,.7*L('pad'),c-12,'saw',cut=3200)
            if sp.get('choir'): pads(S,th,b0,n,prog,.5,c,'choir_aahs')
            for b in range(0,n,2):
                strum(S,th,S.at(b0+b),prog[b%len(prog)],'shamisen',c-12,.4,-.3,.2)
        b0+=n
    return S
FORMS={
 'battle':[('intro',4),('A',8),('B',8),('break',4),('drop',8),('A2',8)],
 'boss':[('intro',4),('A',8),('B',8),('break',4),('drop',8),('C',8)],
 'calm':[('intro',2),('A',8),('B',8),('A2',8)],
 'ambient':[('intro',2),('A',8),('B',8)],
 'hype':[('A',8),('drop',8)],
 'short':[('intro',2),('A',8),('A2',8)],
}
