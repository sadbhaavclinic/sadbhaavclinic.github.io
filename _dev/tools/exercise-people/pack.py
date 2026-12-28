import gzip,json,struct,numpy as np
A='/root/w/npm3/ara3d-data/package/assets/'
def load(f):
    b=gzip.open(A+f).read(); n=struct.unpack('<I',b[4:8])[0]; h=json.loads(b[8:8+n]); 
    tot=max((a['offset']+a['length']*np.dtype(TY[a['type']]).itemsize) for a in h['arrays']); base=(8+n+3)//4*4
    r={a['name']:np.frombuffer(b,TY[a['type']],a['length'],base+a['offset']) for a in h['arrays']}
    return h['meta'],r,(len(b),base,tot)
TY={'Uint32Array':'<u4','Int32Array':'<i4','Float32Array':'<f4','Uint8Array':'u1','Int16Array':'<i2','Uint16Array':'<u2','Int8Array':'i1'}
