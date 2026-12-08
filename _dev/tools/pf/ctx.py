import sys,os
os.chdir('/home/claude/site/sad website copy 12')
t=open(sys.argv[1],encoding='utf-8').read()
for k in sys.argv[2:]:
    i=t.find(k)
    while i>=0:
        a=t.rfind('<',0,max(0,i-1)); a=t.rfind('>',0,i); s=t.rfind('<',0,a)
        # print enclosing element-ish context
        st=t.rfind('\n',0,i); en=t.find('\n',i)
        print('»',repr(t[st+1:en])[:1500]); i=t.find(k,i+1)
    print('---')
