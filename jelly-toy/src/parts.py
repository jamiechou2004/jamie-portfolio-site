"""Rigid parts of the guide + breads, one GLB. Limbs are drawn live in the browser. python parts.py OUT.glb"""
import os,sys,math; os.environ['NOTAIL']='1'; sys.path.insert(0,'/tmp/k')
import bpy,kit; from kit import *
kit.reset(); S=bpy.context.scene
def take(name,ratio=1.):
    """everything new since the last call becomes one object; materials are kept as slots"""
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); new=[o for o in bpy.data.objects if o.type in('MESH','CURVE') and not o.get('done')]; ms=[]
    for o in new: me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); ms.append(me)
    for o in new: bpy.data.objects.remove(o)
    obs=[]
    for me in ms: o=bpy.data.objects.new('p',me); S.collection.objects.link(o); obs.append(o)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=name; o.data.name=name; o['done']=1
    if ratio<1: d=o.modifiers.new('d','DECIMATE'); d.ratio=ratio; bpy.ops.object.modifier_apply(modifier='d')
    for p in o.data.polygons: p.use_smooth=True
    print(name,len(o.data.polygons))
# head around its own centre (sits 1.82 above the floor), eyes are separate so they can blink
hr=V((1.11,.96,.92)); fn=lambda d:V((d.x*(1-.085*d.z),d.y*(1-.06*d.z),d.z)); ball((0,0,0),hr,'ink',40,None,p=2.36,fn=fn); take('head')
def surf(az,el):
    d=V((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); d=d/((abs(d.x)**2.36+abs(d.y)**2.36+abs(d.z)**2.36)**(1/2.36)); d=fn(d); return V((d.x*hr.x,d.y*hr.y,d.z*hr.z))
ball((0,0,0),(.375,.32,.40),'ink',28,None,p=2.5,fn=lambda d:V((d.x*(1-.12*d.z),d.y*(1-.10*d.z),d.z))); take('torso')
tube([V((.36*math.cos(a),.33*math.sin(a),.02*math.sin(3*a))) for a in [2*math.pi*i/16 for i in range(16)]],.155,'acc',cyc=True); take('scarf',.35)
g=[ball((0,0,0),(.182,.175,.182),'acc',24,p=2.4),tube([V((0,0,.18)),V((0,0,.08))],.160,'acc',kind='POLY'),ball((.13,-.06,.02),(.07,.075,.10),'acc',16)]; mesh_union(g,'acc',.018,6); tube([V((.158*math.cos(q),.158*math.sin(q),.175)) for q in [2*math.pi*i/24 for i in range(24)]],.026,'pipe',cyc=True); take('hand',.4)
b=[ball((0,-.06,.145),(.212,.275,.150),'acc',24,p=2.5),tube([V((0,0,.14)),V((0,0,.27))],.19,'acc',kind='POLY')]; mesh_union(b,'acc',.02,6); pts=[]
for u in range(36): a=2*math.pi*u/36; c,sn=math.cos(a),math.sin(a); k=(abs(c)**2.5+abs(sn)**2.5)**(-.4); pts.append(V((.212*c*k,-.06+.275*sn*k,.075)))
tube(pts,.024,'pipe',cyc=True); take('boot',.4)
# ---- breads: centred, resting on z=0; crust colour lives in vertex colours so the browser needs no textures
def bread(name,shapes,crustc,topc,ratio=1.,slashes=()):
    for c in shapes: c()
    for f in slashes: f()
    take(name,ratio); o=bpy.data.objects[name]; me=o.data; zs=[v.co.z for v in me.vertices]; lo,hi=min(zs),max(zs); at=me.color_attributes.new('Color','FLOAT_COLOR','POINT'); cut=[i for i,m in enumerate(me.materials) if m.name=='cream']; cutv=set(v for p in me.polygons if p.material_index in cut for v in p.vertices)
    A,B,C=lin(crustc),lin(topc),lin('#fbe6bd')
    for v in me.vertices:
        t=(v.co.z-lo)/(hi-lo); t=max(0,min(1,(t-.12)/.6)); n=.5+.5*math.sin(v.co.x*9+math.sin(v.co.y*7)*1.4); t=max(0,min(1,t+.12*(n-.5))); at.data[v.index].color=C if v.index in cutv else tuple(A[i]+(B[i]-A[i])*t for i in range(3))+(1,)
def u(objs,vox=.03,sm=8): mesh_union(objs,'orange',vox,sm)
def slash(x,w,h,L): return lambda: tube([V((x-.16+.32*i/8,-w+2*w*i/8,h(-1+2*i/8))) for i in range(9)],.05,'cream',[.2,.7,1,1.1,1.1,1.1,1,.7,.2])
bread('batard',[lambda:ball((0,0,.30),(1.0,.46,.34),'orange',36,p=2.2,fn=lambda d:V((d.x,d.y*(1-.25*d.x*d.x),d.z if d.z>0 else d.z*.85)))],'#e8b064','#a3581e',.7,[slash(x,.27,lambda t,x=x:.30+.335*math.sqrt(max(0,1-x*x*.9-(t*.27/.46)**2))+.0,0) for x in(-.55,-.18,.19,.56)])
def croiss():
    P=[ball((.78*math.sin(a),-.62*math.cos(a)+.30,.27*(1-.25*abs(a)/1.45)),(.20,.31*(1-.42*(abs(a)/1.45)**1.5),.29*(1-.40*(abs(a)/1.45)**1.5)),'orange',24,M.Identity(4)) for a in()]
    for i in range(7):
        a=(i-3)/3*1.35; s=1-.50*(abs(i-3)/3)**1.4; mw=M.Translation((.86*math.sin(a),.62-.80*math.cos(a),.31*s))@M.Rotation(a*.95,4,'Z'); P.append(ball((0,0,0),(.29*(.7+.3*s),.37*s,.32*s),'orange',24,mw,p=2.0))
    u(P,.018,2)
bread('croissant',[croiss],'#e6a650','#98501a',.3)
bread('bun',[lambda:ball((0,0,.28),(.56,.56,.40),'orange',36,p=2.3,fn=lambda d:V((d.x,d.y,d.z if d.z>0 else d.z*.65)))],'#efc27a','#b8651f',.7)
def toast():
    o=[]
    def arc(cx,cz,r,a0,a1,n=12): o.extend([(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cz+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)])
    k=.42; arc(1.45*k,-1.2*k,.3*k,-90,0); arc(1.35*k,.9*k,.8*k,-52,90); arc(-1.35*k,.9*k,.8*k,90,232); arc(-1.45*k,-1.2*k,.3*k,180,270)
    m=M.Translation((0,.05,.16))@M.Rotation(-math.pi/2,4,'X'); extrude(o,.30,'orange',.08,m); extrude([(x*.86,z*.86) for x,z in o],.33,'cream',.05,m)
bread('toast',[toast],'#c9803c','#b86a2c',.5)
def bag(): ball((0,0,.23),(1.45,.27,.25),'orange',36,p=2.4,fn=lambda d:V((d.x,d.y*(1-.35*d.x*d.x),d.z*(1-.2*d.x*d.x) if d.z>0 else d.z*.9)))
bread('baguette',[bag],'#e8b064','#a0561e',.7,[slash(x,.16,lambda t,x=x:.23+.245*math.sqrt(max(0,1-(x/1.45)**2-(t*.16/.27)**2)),0) for x in(-.95,-.48,0,.48,.95)])
bpy.ops.export_scene.gltf(filepath=sys.argv[1],export_format='GLB',export_yup=True,export_apply=True,export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_active_vertex_color_when_no_material=True)
