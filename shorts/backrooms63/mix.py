# voice (pieces at the seconds of the user) + effects made here; no music.  python3 shorts/backrooms63/mix.py <seconds> -> out/b63/mix.wav
import re, subprocess, sys
import numpy as np
SR=48000; T=float(sys.argv[1]) if len(sys.argv)>1 else 63; N=int(63*SR); rng=np.random.default_rng(3)
def dec(af=""): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","out/b63/voice/voice.mp3",*(["-af",af] if af else []),"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
V=dec(); k=1.13; MAN=dec(f"aresample={SR},asetrate={int(SR*k)},aresample={SR},atempo={1/k:.6f},highpass=f=170,treble=g=2")
cuts=eval(re.search(r"= (\[\[.*\]\]);",open("shorts/backrooms63/words.ts").read()).group(1)); out=np.zeros(N)
def put(x,t,g=1.0):
    i=int(t*SR); n=min(len(x),N-i); out[i:i+n]+=x[:n]*g
def fade(x,a=.008,b=.02): x=x.copy(); n=int(a*SR); m=int(b*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x
for c in cuts:
    s=MAN if len(c)>3 else V; x=s[int(c[0]*SR):int(min(c[1],55.14)*SR)]
    if len(c)>3: x=x*np.sqrt(np.mean(V[int(c[0]*SR):int(c[1]*SR)]**2)/np.mean(x**2))*(0.72 if c[3]=="whisper" else 1)
    put(fade(x),c[2])
vr=np.sqrt(np.mean(V[np.abs(V)>.02]**2))
def band(n,lo,hi):
    f=np.fft.rfftfreq(n,1/SR); s=np.fft.rfft(rng.standard_normal(n)); s*=1/(1+(lo/np.maximum(f,1))**6)/(1+(f/hi)**6); x=np.fft.irfft(s,n); return x/np.sqrt(np.mean(x**2))
env=lambda n,a,d: np.minimum(1,np.arange(n)/SR/a)*np.exp(-np.maximum(0,np.arange(n)/SR-a)/d)
def sip(l=.42): n=int(l*SR); t=np.arange(n)/SR; return fade(band(n,1500+0*n,5200)*(0.55+0.45*np.sin(2*np.pi*(27+20*t)*t))*np.sin(np.pi*t/l)**.7,.02,.05)
def shh(l=.42): n=int(l*SR); t=np.arange(n)/SR; return fade(band(n,2300,7500)*np.minimum(1,t/.05)*np.minimum(1,(l-t)/.12),.01,.05)
def thud(f0=80,d=.16,l=.6): n=int(l*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(f0*t+f0*.05*(1-np.exp(-t*30))))*np.exp(-t/d)*1.6+band(n,200,1800)*np.exp(-t/.03)*.8
def trap():
    n=int(.95*SR); t=np.arange(n)/SR; x=np.zeros(n); f=95+70*t; ph=np.cumsum(f)/SR; cr=(np.abs(np.modf(ph)[0]-.5)*4-1)**5*np.exp(-((t-.13)/.11)**2)*1.2; x+=cr+band(n,600,2600)*np.exp(-((t-.13)/.1)**2)*.25; a=thud(70,.15,.6); i=int(.32*SR); x[i:i+len(a)]+=a*1.1; j=int(.41*SR); b=thud(95,.09,.4); x[j:j+len(b)]+=b*.5; c=band(int(.03*SR),2000,6000)*np.exp(-np.arange(int(.03*SR))/SR/.006); x[:len(c)]+=c*.9; return x
FX=[(sip(),.42,.30),(sip(.36),3.58,.22),(trap(),5.82,.6),(thud(46,.26,1.0),8.6,.95),(thud(120,.05,.3),8.72,.3),(sip(),9.42,.26),(shh(),12.68,.30)]
def tick(f=2100): n=int(.12*SR); t=np.arange(n)/SR; return fade(np.sin(2*np.pi*f*t)*np.exp(-t/.006)+.7*np.sin(2*np.pi*f*.43*t)*np.exp(-t/.018)+band(n,1500,6000)*np.exp(-t/.004)*.6,.0006,.02)
# the lamps go out: far ones softly, the last ten one by one (the frames of OUT in film.ts)
FX+=[(tick(1900+90*(i%4)),(392+62+i*4.1)/30,.10+.012*i) for i in range(8)]+[(tick(2100-40*n),(392+137-n*4.6)/30,.42-.022*n) for n in range(10)]
for x,t,g in FX: put(x,t,g*vr)
g=10**(-15.2/20)/max(1e-9,np.sqrt(np.mean(out[np.abs(out)>.02]**2))); y=np.tanh(out*g/.72)*.72
y[:int(T*SR)].astype("<f4").tofile("out/b63/m.f32"); subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","out/b63/m.f32","out/b63/mix.wav"],check=True); print("peak dB",20*np.log10(np.abs(y).max()))
