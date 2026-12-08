import re,sys
f=sys.argv[1]; t=open(f,encoding='utf-8').read()
CARDS={
'Wireless Intraoral Scanner':'Takes a 3D digital copy of your teeth with a small wand, instead of messy impression putty. Faster, more comfortable, and gives a precise fit for crowns, bridges, aligners and implants.',
'Endomotor':'A controlled electric motor that cleans and shapes the root canals during root canal treatment. It makes the procedure smoother and quicker than hand instruments alone, with built-in safety settings.',
'Apex Locator':'Electronically measures the exact length of each root canal, so the canal is cleaned and sealed fully to its end. It also reduces the number of X-rays needed.',
'Dentium Implant Kit':'The set of precision drills and tools for placing dental implants. It prepares the bone to the exact size of the implant, which helps the implant hold firmly from day one.',
'Physiodispensor':'The surgical motor used for implant placement. It drills slowly with a constant flow of cool sterile water, protecting your jawbone from heat, and measures how firmly the implant is held.',
'Intra Oral Camera':'A small camera that shows your teeth on a screen. You see the decay, cracks or tartar for yourself, and the pictures are saved in your records.',
'Composite Warmer':'Gently warms tooth-coloured filling material so it flows better into the cavity and sets well, for a closer fit and a stronger filling.',
'DC Portable IOPA Machine':'A small, low-dose dental X-ray taken right at the dental chair, so you do not need to move rooms. Quick pictures guide root canal treatment and implants.',
'Zumax Surgical Loupe':'Magnifying glasses worn by the dentist for a sharper, enlarged view of your teeth during detailed work such as root canals and fillings.',
}
PARAS={
'A dental restoration or dental filling is':'A filling repairs a tooth damaged by decay or a small break. We remove the decay and rebuild the tooth with a tooth-coloured material, so it looks natural and you can chew comfortably again.',
'A root canal is a treatment to repair and save':'Root canal treatment saves a tooth whose inner nerve (pulp) is infected or badly damaged, usually from deep decay, a crack or an injury. Under local anaesthetic, we remove the infected pulp, clean and disinfect the canals inside the root, then fill and seal them. Most teeth need a crown afterwards for strength. It is usually no more painful than a normal filling, and it lets you keep your own tooth.',
'The primary use of dental implants is':'A dental implant is a small titanium post placed in the jawbone to replace a missing tooth root. Over a few months the bone bonds to it, and a crown, bridge or denture is then fixed on top. Looked after well, implants can last many years.',
'A crown is a type of dental restoration':'A crown is a cap that covers a weak, broken or heavily filled tooth (or an implant) to protect it and restore its shape and strength. It is cemented in place and can be made in metal, ceramic or metal-ceramic, depending on the tooth and your budget.',
'We understand that each smile is unique':'Every smile is different. We plan cosmetic treatment around your own teeth, face and lips, so the result looks natural, not artificial.',
'Teeth cleaning (also known as prophylaxis':'Scaling and polishing removes hard tartar that brushing cannot, especially between teeth and near the gums. It keeps gums healthy and breath fresh. Most people benefit from a cleaning every six to twelve months.',
}
n=0
def rep(m):
    global n
    h=m.group(1)
    if h not in CARDS: print('MISSING',h); return m.group(0)
    n+=1; return m.group(0)[:m.start(3)-m.start(0)]+CARDS[h]+m.group(0)[m.end(3)-m.start(0):]
t=re.sub(r'(?s)<h3>([^<]*)</h3>(\s*<span class="position[^>]*>[^<]*</span>\s*<div class="faded">\s*<p>)(.*?)</p>',rep,t)
for k,v in PARAS.items():
    m=re.search(r'(?s)(<p[^>]*>)\s*'+re.escape(k)+r'.*?</p>',t)
    if not m: print('MISS',k); continue
    t=t[:m.start()]+m.group(1)+v+'</p>'+t[m.end():]; n+=1
open(f,'w',encoding='utf-8').write(t); print('replaced',n)
