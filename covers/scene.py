import bpy,math,sys,random
from mathutils import Vector,Matrix
which,W,H,SAMP,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
D=bpy.data;bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(h,rough=.5,metal=0,coat=0):
    m=D.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;return m
RED,RB,BLUE,CREAM,CANVAS,JAVA='#4d0e12','#8a1222','#a5bcd6','#f5efc6','#f9f7ec','#231815'
def link(o,m=None,smooth=False,parent=None):
    S.collection.objects.link(o)
    if m:o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    if parent:o.parent=parent
    return o
def empty(loc=(0,0,0),rot=(0,0,0),parent=None):
    e=D.objects.new('e',None);S.collection.objects.link(e);e.location=loc;e.rotation_euler=rot;e.parent=parent;return e
def mesh(v,f):
    m=D.meshes.new('x');m.from_pydata(v,[],f);m.update();return m
def box(sx,sy,sz,loc,m,bev=.02,parent=None,rot=(0,0,0),taper=1):
    x,y,z=sx/2,sy/2,sz/2
    v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z)]+[(a*taper,b*taper,z) for a,b in((-x,-y),(x,-y),(x,y),(-x,y))]
    o=link(D.objects.new('b',mesh(v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])),m,parent=parent);o.location=loc;o.rotation_euler=rot
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='NONE'
        for p in o.data.polygons:p.use_smooth=True
        o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def slab(w,h,t,r,loc,m,parent=None,rot=(0,0,0),bev=.02):
    'rounded rectangle in XY, thickness along Z'
    c=D.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=t/2-bev;c.bevel_depth=bev;c.bevel_resolution=4;c.offset=-bev
    s=c.splines.new('POLY');P=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for k in range(13):a=math.radians(a0+k*7.5);P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    s.points.add(len(P)-1)
    for p,q in zip(s.points,P):p.co=(q[0],q[1],0,1)
    s.use_cyclic_u=True;o=D.objects.new('s',c);S.collection.objects.link(o);c.materials.append(m);o.location=loc;o.rotation_euler=rot;o.parent=parent;return o
def screen(img,w,h,loc,parent,rot=(0,0,0),r=0,strength=1.0):
    n=13;P=[]
    r=max(r,.001)
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for k in range(n):a=math.radians(a0+k*90/(n-1));P.append((cx+r*math.cos(a),cy+r*math.sin(a),0))
    me=mesh(P,[tuple(range(len(P)))]);uv=me.uv_layers.new()
    for l in me.loops:
        x,y,_=P[l.vertex_index];uv.data[l.index].uv=(x/w+.5,y/h+.5)
    m=D.materials.new('scr');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();t=nt.nodes.new('ShaderNodeTexImage');t.image=D.images.load(img);t.interpolation='Cubic'
    e=nt.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=strength;g=nt.nodes.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.12
    x=nt.nodes.new('ShaderNodeMixShader');x.inputs[0].default_value=.008;u=nt.nodes.new('ShaderNodeOutputMaterial')
    for a,b in((t.outputs[0],e.inputs[0]),(e.outputs[0],x.inputs[1]),(g.outputs[0],x.inputs[2]),(x.outputs[0],u.inputs[0])):nt.links.new(a,b)
    o=link(D.objects.new('screen',me),m,parent=parent);o.location=loc;o.rotation_euler=rot;return o
def ball(r,loc,m,scale=(1,1,1),parent=None,sub=4,disp=0,seed=0):
    import bmesh
    b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=r);me=D.meshes.new('i');b.to_mesh(me);b.free()
    o=link(D.objects.new('i',me),m,True,parent);o.location=loc;o.scale=scale
    if disp:
        t=D.textures.new('t','CLOUDS');t.noise_scale=r*.45;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=disp;d.mid_level=.5
    return o
def cyl(r,h,loc,m,r2=None,parent=None,rot=(0,0,0),bev=.02,n=64):
    import bmesh
    b=bmesh.new();bmesh.ops.create_cone(b,cap_ends=True,segments=n,radius1=r,radius2=r if r2 is None else r2,depth=h);me=D.meshes.new('c');b.to_mesh(me);b.free()
    o=link(D.objects.new('c',me),m,True,parent);o.location=loc;o.rotation_euler=rot
    if bev:
        q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=4;q.limit_method='ANGLE'
    o.modifiers.new('n','WEIGHTED_NORMAL');return o
def text(s,size,loc,m,font='anton',parent=None,rot=(0,0,0),ex=.006,align='CENTER'):
    c=D.curves.new('t','FONT');c.body=s;c.font=D.fonts.load(f'//f/{font}.ttf' if 0 else f'/home/claude/covers/f/{font}.ttf',check_existing=True);c.size=size;c.extrude=ex;c.align_x=align;c.align_y='CENTER'
    o=D.objects.new('t',c);S.collection.objects.link(o);c.materials.append(m);o.location=loc;o.rotation_euler=rot;o.parent=parent;return o
X90=math.pi/2
def laptop(img,body='#ddd6c4',rot=0):
    R=empty(rot=(0,0,rot));al=mat(body,.32,.75);dk=mat('#17100e',.45);key=mat('#2a1f1b',.55)
    slab(3.3,2.25,.13,.14,(0,0,.075),al,R,bev=.03)
    slab(2.98,1.02,.02,.05,(0,.42,.139),mat('#1a1210',.6),R,bev=.004)
    y=.86
    for row in(14,14,13,12):
        w=2.9/row
        for i in range(row):box(w-.035,.155,.03,(-1.45+w*(i+.5),y,.155),key,.012,R)
        y-=.19
    x=-1.45
    for w in(.21,.21,.21,.26,1.14,.26,.21,.2,.2):box(w-.035,.155,.03,(x+w/2,y,.155),key,.012,R);x+=w
    slab(1.15,.72,.01,.05,(0,-.62,.141),mat('#cbc3ae',.28,.75),R,bev=.003)
    L=empty((0,1.08,.13),(math.radians(-14),0,0),R)
    slab(3.3,2.16,.07,.12,(0,.035,1.09),al,L,(X90,0,0),bev=.02)
    slab(3.22,2.08,.012,.1,(0,-.004,1.09),dk,L,(X90,0,0),bev=.003)
    screen(img,3.06,1.9125,(0,-.0125,1.11),L,(X90,0,0),.04)
    cyl(.05,2.6,(0,1.09,.12),mat('#2a1f1b',.5),parent=R,rot=(0,X90,0));return R
def phone(img,loc,rot,body='#231815'):
    R=empty(loc,rot);slab(1.06,2.2,.11,.19,(0,0,0),mat(body,.25,.6,.5),R,bev=.035);slab(1.0,2.14,.01,.16,(0,0,.053),mat('#0f0a09',.2),R,bev=.003)
    screen(img,.955,2.03,(0,0,.0605),R,r=.12);slab(.26,.055,.004,.027,(0,.945,.064),mat('#0f0a09',.3),R,bev=.001);return R
def pin(n,loc,s=1):
    R=empty(loc);R.scale=(s,)*3;m=mat('#a3172a',.35,0,.3);ball(.16,(0,0,.42),m,parent=R);q=cyl(.004,.3,(0,0,.2),m,r2=.143,parent=R,bev=0);q.modifiers.clear()
    return R
def area(loc,size,e,col=(1,1,1),to=(0,0,.6)):
    l=D.lights.new('a','AREA');l.size=size;l.energy=e;l.color=col;o=D.objects.new('a',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def cam(loc,to,lens,shift=(0,0)):
    c=D.cameras.new('c');c.lens=lens;c.shift_x,c.shift_y=shift;o=D.objects.new('c',c);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
def floor(z=0):
    o=link(D.objects.new('f',mesh([(-30,-30,z),(30,-30,z),(30,30,z),(-30,30,z)],[(0,1,2,3)])),mat('#ffffff',1));o.is_shadow_catcher=True
def tag(loc,rot,lines,s=1,body=CREAM):
    R=empty(loc,rot);R.scale=(s,)*3
    slab(1.25,.66,.05,.09,(0,0,0),mat(body,.45),R,bev=.012);cyl(.055,.06,(-.5,0,.0),mat(RED,.4),parent=R,bev=0)
    text(lines[0],.3,(.1,.1,.028),mat(RED,.4),parent=R);text(lines[1],.2,(.1,-.17,.028),mat(JAVA,.4),'serif',R);return R

if which=='easy':
    laptop('easy.png',rot=math.radians(12));floor()
    B=empty((2.02,-.72,0),(0,0,math.radians(-14)))
    kr=mat('#ecdcae',.75)
    # open paper bag: four walls
    w,d,h=1.12,.66,1.3
    for sx,sy,px,py in((w,.02,0,-d/2),(w,.02,0,d/2),(.02,d,-w/2,0),(.02,d,w/2,0)):box(sx,sy,h,(px,py,h/2),kr,.006,B)
    box(w,d,.02,(0,0,.02),kr,.005,B)
    for i in(-.012,):text('Easy',.36,(0,-d/2+i,.74),mat(RED,.5),parent=B,rot=(X90,0,0));text('pick',.38,(.02,-d/2+i,.42),mat(RED,.5),'serif',B,(X90,0,0),.008)
    crust=mat('#c98a3f',.6);cut=mat('#f0d29a',.7)
    G=empty((.36,.08,1.45),(math.radians(-6),math.radians(16),0),B);ball(.15,(0,0,.1),crust,(1,1,5.0),G)
    for k in range(5):ball(.06,(-.02,-.125+abs(k-2)*.012,-.2+k*.2),cut,(1.5,.55,.55),G).rotation_euler=(0,math.radians(35),0)
    M=empty((-.02,.12,1.42),(0,math.radians(-4),0),B);wh=mat('#fbfaf3',.35);box(.34,.34,.62,(0,0,0),wh,.02,M);box(.345,.345,.24,(0,0,-.02),mat(BLUE,.35),.02,M);
    box(.34,.34,.18,(0,0,.4),wh,.012,M,taper=.35);cyl(.075,.08,(0,-.02,.52),mat(RB,.35),parent=M,bev=.015)
    gr=[mat('#5f8a3e',.6),mat('#7ba751',.6)]
    random.seed(4)
    for k in range(9):ball(.17,(-.38+random.uniform(-.1,.12),random.uniform(-.14,.14),1.34+random.uniform(-.02,.2)),gr[k%2],parent=B,disp=.12,sub=5)
    ball(.17,(.1,-.17,1.36),mat('#c1252f',.22,0,.6),(1,1,.92),B);ball(.03,(.1,-.17,1.52),gr[0],(1.8,1.8,.4),B)
    ball(.16,(-.12,-.2,1.3),mat('#e6a92e',.25,0,.5),(1,1,1.05),B);
    # on the table
    ap=mat('#b3202e',.2,0,.7);ball(.23,(1.0,-1.62,.215),ap,(1,1,.95));cyl(.018,.16,(1.02,-1.62,.48),mat('#4b3320',.7),rot=(0,.3,0),bev=.004);ball(.09,(1.12,-1.6,.5),gr[1],(1.2,.5,.22))
    ball(.17,(1.42,-1.86,.16),mat('#e38b2c',.45),disp=.004);
    tag((-1.98,-1.12,.27),(math.radians(70),0,math.radians(-8)),('BD 3.070','full price'),.82)
    cam((-1.9,-8.4,3.2),(.33,0,.93),53)
if which=='fort':
    laptop('fort.png',rot=math.radians(12));floor()
    sand=mat('#eed7a0',.8);sand2=mat('#dfc184',.85);dark=mat(RED,.6)
    F=empty((.62,-.18,.17),(0,0,math.radians(8)));F.scale=(.92,)*3
    slab(2.25,1.75,.12,.3,(0,0,.05),sand2,F,bev=.05)
    def tower(x,y,sx,sy,h,n=3,m=sand):
        box(sx,sy,h,(x,y,.1+h/2),m,.018,F,taper=.94);tx,ty=sx*.94,sy*.94;box(tx+.05,ty+.05,.06,(x,y,.1+h),m,.012,F)
        q=tx/(2*n-1)
        for a in range(n):
            for yy in(-ty/2+.03,ty/2-.03):box(q,.09,.12,(x-tx/2+q*(2*a+.5),y+yy,.1+h+.085),m,.012,F)
        k=max(2,round(ty/(2*q)))
        for b in range(1,k):
            for xx in(-tx/2+.04,tx/2-.04):box(.09,q,.12,(x+xx,y-ty/2+ty*b/k,.1+h+.085),m,.012,F)
    tower(-.78,-.42,.5,.5,.72);tower(.78,-.42,.5,.5,.72);tower(-.78,.5,.46,.46,.86);tower(.78,.5,.46,.46,.86)
    tower(0,.12,.95,.62,1.2,4)
    for x0 in(-.4,.4):
        box(.62,.2,.46,(x0,-.46,.33),sand,.015,F)
        for a in(-.2,0,.2):box(.1,.2,.1,(x0+a,-.46,.6),sand,.012,F)
    def arch(x,y,z,w,h):
        c=D.curves.new('a','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=.012;s=c.splines.new('POLY');P=[(-w/2,0),(w/2,0)]+[(w/2*math.cos(math.radians(t)),h-w/2+w/2*math.sin(math.radians(t))) for t in range(0,181,10)]
        s.points.add(len(P)-1)
        for p,q in zip(s.points,P):p.co=(q[0],q[1],0,1)
        s.use_cyclic_u=True;o=D.objects.new('a',c);S.collection.objects.link(o);c.materials.append(dark);o.location=(x,y,z);o.rotation_euler=(X90,0,0);o.parent=F
    box(.44,.26,.62,(0,-.5,.41),sand,.02,F);arch(0,-.637,.11,.26,.42)
    for x in(-.78,.78):arch(x,-.672,.45,.09,.2)
    for x in(-.26,0,.26):arch(x,-.195,.92,.09,.22)
    for q,(x,y,z) in zip('123',((-.78,-.42,.98),(0,.12,1.46),(.78,-.42,.98))):
        P=pin(q,(x,y,z));P.parent=F;P.scale=(.95,)*3;text(q,.21,(0,-.158,.42),mat(CREAM,.4),parent=P,rot=(X90,0,0),ex=.004)
    for x,y in((-1.02,-.02),(1.02,.05)):
        cyl(.022,.42,(x,y,.3),mat('#7a4f2a',.8),parent=F,bev=0)
        for k in range(7):
            a=k*math.pi*2/7;ball(.13,(x+.12*math.cos(a),y+.12*math.sin(a),.5),mat('#5f8a3e',.7),(1.1,.22,.12),F).rotation_euler=(0,.35,a)
    R=empty((-1.96,-1.1,.3),(math.radians(70),0,math.radians(-10)));R.scale=(.82,)*3;slab(1.5,.72,.045,.07,(0,0,0),mat(BLUE,.5),R,bev=.01);text('MUSEUM',.25,(-.16,.1,.026),mat(RED,.4),parent=R);text('ticket',.24,(-.16,-.16,.026),mat(JAVA,.4),'serif',R)
    for k in range(8):cyl(.017,.05,(.4,-.3+k*.086,0),mat(RED,.5),parent=R,bev=0,n=20)
    cam((-1.9,-8.4,3.2),(-.05,0,.93),55)
if which=='pause':
    phone('p2.png',(1.0,.35,1.5),(math.radians(82),math.radians(7),math.radians(-16)),'#6b1a20')
    phone('p1.png',(-.62,-.1,1.42),(math.radians(82),math.radians(-7),math.radians(14)))
    floor(.0)
    R=empty((1.5,-1.0,.8),(math.radians(80),0,math.radians(-10)));R.scale=(.7,)*3
    ringm=mat(BLUE,.3,0,.4);cyl(.64,.17,(0,0,0),mat(RED,.3,0,.5),parent=R,bev=.05,n=128)
    bpy.ops.mesh.primitive_torus_add(major_radius=.64,minor_radius=.075,major_segments=128,minor_segments=32);t=bpy.context.object;t.parent=R;t.location=(0,0,.05);t.data.materials.append(ringm)
    for p in t.data.polygons:p.use_smooth=True
    for x in(-.17,.17):slab(.17,.58,.12,.05,(x,0,.12),mat(CREAM,.35,0,.3),R,bev=.03)
    cam((-.9,-8.6,2.35),(.34,0,1.34),64)
area((-4,-5,6),5,330,(1,.96,.9));area((5,-3,4),3,95,(.9,.95,1));area((1,5,5),4,210)
w=D.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.98,.95,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
S.render.engine='CYCLES';c=S.cycles;c.device='CPU';c.samples=SAMP;c.use_adaptive_sampling=True;c.adaptive_threshold=.02;c.use_denoising=True;c.max_bounces=6
S.render.film_transparent=True;S.render.resolution_x=W;S.render.resolution_y=H;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=out
bpy.ops.render.render(write_still=True)
