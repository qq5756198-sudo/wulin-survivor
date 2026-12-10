import json,sys,io,base64,os
from PIL import Image
NA='/home/user/assets/ks/Assets/NinjaAdventure/Actor/'
OUT=json.load(open(sys.argv[1]))
F={'历飞雨':'Characters/BlueSamurai','禾二丫':'Characters/Cavegirl2','地球代表团长':'Characters/Inspector','护航舰长':'Characters/RobotGrey',
 '乔峰':'Characters/Hunter','杨过':'Characters/Villager2','令狐冲':'Characters/Samurai','小龙女':'Characters/Princess','张无忌':'Characters/Boy',
 '郭靖':'Characters/Villager','段誉':'Characters/Villager3','黄药师':'Characters/Master','欧阳锋':'Characters/Monk2','风清扬':'Characters/OldMan3','黄蓉':'Characters/SorcererOrange',
 '一灯':'Characters/Monk','张三丰':'Characters/OldMan','洪七公':'Characters/OldMan2','虚竹':'Characters/NinjaYellow','任我行':'Characters/Vampire','梅超风':'Characters/SorcererBlack',
 '白昼议长':'Characters/Spirit','赤曜议长':'Characters/RobotGreen','万相议长':'Characters/DemonGreen','沧溟议长':'Monsters/Octopus','玄穹议长':'Boss/GiantSpirit',
 '岩甲族':'Characters/Statue','菌语族':'Monsters/Mushroom','赤鳞族':'Monsters/Lizard2','噬星族':'Monsters/Larva','荷官':'Monsters/GoldRacoon'}
def b64(im):
    bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
OUT['_faces2']={}
for k,v in F.items():
    p=NA+v+'/Faceset.png'
    if not os.path.exists(p):print('missing',p);continue
    OUT['_faces2'][k]=b64(Image.open(p).convert('RGBA'))
json.dump(OUT,open(sys.argv[1],'w'));print(len(OUT['_faces2']))
