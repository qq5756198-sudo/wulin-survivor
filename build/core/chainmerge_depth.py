# chainmerge.py 里的 depth_at 单独拿出来给 replfold.py 用
def depth_at(s,pos):
    d=0;q=None;i=0;n=len(s)
    while i<pos:
        c=s[i]
        if q:
            if c=='\\':i+=2;continue
            if c==q:q=None
        elif c=='/' and s[i+1:i+2]=='/':
            j=s.find('\n',i);i=n if j<0 else j;continue
        elif c=='/' and s[i+1:i+2]=='*':
            j=s.find('*/',i+2);i=n if j<0 else j+2;continue
        elif c in '\'"`':q=c
        elif c in '{([':d+=1
        elif c in '})]':d-=1
        i+=1
    return d
