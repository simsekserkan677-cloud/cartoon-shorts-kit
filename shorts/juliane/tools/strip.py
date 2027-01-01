"""pictures side by side: strip.py <out.png> <height> <a.png> <b.png> ..."""
import sys
from PIL import Image
h=int(sys.argv[2]); l=[Image.open(p).convert("RGB") for p in sys.argv[3:]]; l=[i.resize((round(i.width*h/i.height),h)) for i in l]
s=Image.new("RGB",(sum(i.width for i in l),h)); x=0
for i in l: s.paste(i,(x,0)); x+=i.width
s.save(sys.argv[1])
