import sys,importlib,pickle,shapely,numpy as np,pyarrow.parquet as pq
D=sys.argv[1]+'/';R=importlib.import_module('3-roads');o=[];i=[];B=R.B
t=pq.read_table(D+'building.parquet',columns=['geometry','bbox','class','subtype','height','num_floors','names']).to_pylist()
for r in t:
    b=r['bbox']
    if not(b['xmin']>B[0] and b['xmax']<B[2] and b['ymin']>B[1] and b['ymax']<B[3]) or r['class'] in('roof','carport','shelter','bridge_structure'):continue
    g=shapely.from_wkb(r['geometry'])
    for q in getattr(g,'geoms',[g]):
        p=shapely.Polygon(R.XY(np.array(q.exterior.coords)));p=p.buffer(0) if not p.is_valid else p
        if p.geom_type!='Polygon' or p.area<14:continue
        o.append(p);i.append((r['class'],r['subtype'],r['height'],r['num_floors'],(r['names'] or {}).get('primary')))
pickle.dump(o,open(D+'bld.pkl','wb'));pickle.dump(i,open(D+'bldi.pkl','wb'));print(len(o))
