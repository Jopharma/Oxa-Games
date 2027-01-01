import sys,os,time,pyarrow.fs as fs,pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.parquet as pq
from urllib.parse import urlparse
px=urlparse(os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy') or '')
po={'scheme':'http','host':px.hostname,'port':px.port}
if px.username:po.update(username=px.username,password=px.password)
S=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=po if px.hostname else None,tls_ca_file_path='/root/.ccr/ca-bundle.crt') if 'tls_ca_file_path' in fs.S3FileSystem.__init__.__doc__ or True else None
th,ty=sys.argv[1].split('/');B=(35.78,31.86,36.06,32.08)
p=f'overturemaps-us-west-2/release/2026-12-16.0/theme={th}/type={ty}/';t=time.time()
d=ds.dataset(p,filesystem=S);f=(pc.field('bbox','xmin')<B[2])&(pc.field('bbox','xmax')>B[0])&(pc.field('bbox','ymin')<B[3])&(pc.field('bbox','ymax')>B[1])
T=d.to_table(filter=f);pq.write_table(T,f'/tmp/claude-0/s/685545952057/scratchpad/amd/{ty}.parquet');print(ty,T.num_rows,round(time.time()-t),T.schema.names)
