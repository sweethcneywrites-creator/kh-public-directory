#!/usr/bin/env python3
"""Publish validated public-facing Kismet Harbor pages from the Apps Script public feed."""
import json, os, re
from pathlib import Path
from urllib.parse import urlsplit, parse_qsl, urlencode, urlunsplit
from urllib.request import Request, urlopen

base=os.environ.get('KH_FEED_URL','').strip()
if not base.startswith('https://script.google.com/macros/s/') or '/exec' not in base:
    raise SystemExit('KH_FEED_URL must be the public Apps Script /exec URL')
p=urlsplit(base)
query=[(k,v) for k,v in parse_qsl(p.query) if k!='feed']+[('feed','directory')]
url=urlunsplit((p.scheme,p.netloc,p.path,urlencode(query),''))
req=Request(url,headers={'User-Agent':'KismetHarbor-Static-Publisher/2.0','Accept':'text/javascript'})
with urlopen(req,timeout=90) as response:
    response_text=response.read(5_000_000).decode('utf-8-sig').strip()
prefix='window.khDirectoryBundleReceive('
if not response_text.startswith(prefix) or not response_text.endswith(');'):
    raise SystemExit('Unexpected response; make sure updated Code.gs is deployed as a new /exec version')
data=json.loads(response_text[len(prefix):-2])
if data.get('version')!=2:raise SystemExit('Unexpected bundle version')
# Fail closed if the backend accidentally starts including new or private columns.
whitelist={
 'characters':{'Character ID','Name','Full Name','Status','Published','Faceclaim','Date of Birth','Pronouns','Neighborhood','Occupation (for jobs NOT listed on locations page)','Time in Kismet Harbor','Custom Blurb','__rich_Custom Blurb','Blog URL','Introduction URL','Portrait URL'},
 'npcs':{'Name / Group','Status','Category','Description','NPC ID'},
 'locations':{'Location ID','Name','Status','Neighborhood','Location','Year Opened','Owner Slots','Photo URL','Description','__rich_Description','Rental / Services','staff','hires'},
 'activities':{'Activity ID','Activity Name','Category','Schedule Display','Location','Season','Description'},
 'members':{'Activity ID','Character ID','NPC ID','person','Role'},
 'alumni':{'School','Graduation Year','Character Name','Character ID','NPC ID','Status','derivedStatus','Degree / Major'},
 'relationships':{'Section','Category','Relationship Text','Open Slots','Linked People'},
 'living':{'Neighborhood','Property Section','Building / Property','Residents','Residence Details','Availability','Open Roommate Slots'},
 'wanted':{'Connection ID','Category','Status','Connection Title','Wanted By','Filled By','Tumblr Post URL','Total Slots','Filled Slots','Wanted By Character ID','Age Range','Gender Preference','Plot Preview','Date Added'},
 'anniversaries':{'Month','Day','Year','Custom Event Name'},
 'birthdays':{'Name','Status','Date of Birth','Character ID','NPC ID'},
 'retiredFaceclaims':{'Faceclaim'}
}
def public_character(row):
    status=str(row.get('Status','')).strip().lower()
    published=str(row.get('Published','')).strip().lower()
    return published in {'','published'} and (status=='active' or all(x in {'npc','retired','deceased'} for x in re.split(r'\s*[,;]\s*',status)))

for typ,fields in whitelist.items():
    rows=data.get(typ)
    if not isinstance(rows,list):raise SystemExit('Invalid or missing data section: '+typ)
    for row in rows:
        if not isinstance(row,dict) or set(row)-fields:
            raise SystemExit('Non-approved field in '+typ+'; refusing to publish')
        if typ=='characters' and not public_character(row):
            raise SystemExit('Found non-public character: refusing to publish')
        if typ=='retiredFaceclaims' and (set(row)!={'Faceclaim'} or not isinstance(row['Faceclaim'],str) or not row['Faceclaim'].strip()):
            raise SystemExit('Invalid retired faceclaim')
        if typ=='locations':
            if not isinstance(row.get('staff',[]),list) or not isinstance(row.get('hires',[]),list):raise SystemExit('Invalid location staffing')
            for staff in row['staff']:
                if set(staff)-{'Position Type','Display Order','Role / Job Title','person','Location ID'}:raise SystemExit('Unexpected staff field')
        if typ=='relationships':
            linked=row.get('Linked People',[])
            if not isinstance(linked,list):raise SystemExit('Invalid relationship identities')
            seen=set()
            for person in linked:
                if not isinstance(person,dict) or set(person)!={'id','name','aliases','statuses'}:
                    raise SystemExit('Unexpected relationship identity fields')
                if not isinstance(person['id'],str) or not person['id'].strip() or not isinstance(person['name'],str) or not person['name'].strip():
                    raise SystemExit('Invalid relationship identity')
                if person['id'] in seen:raise SystemExit('Duplicate relationship identity')
                seen.add(person['id'])
                if not isinstance(person['aliases'],list) or not all(isinstance(v,str) for v in person['aliases']):
                    raise SystemExit('Invalid relationship aliases')
                if not isinstance(person['statuses'],list) or not all(isinstance(v,str) and v in {'npc','retired','deceased'} for v in person['statuses']):
                    raise SystemExit('Invalid relationship statuses')
if not isinstance(data.get('statusByName'),dict): raise SystemExit('Missing public badge names')
allowed_theme={'rust','rose','cream','maroon','italic','link','paper','ink','line'}
if not isinstance(data.get('theme'),dict) or set(data['theme'])-allowed_theme:raise SystemExit('Unexpected theme keys')
shared={k:data[k] for k in ('version','generated','theme')}
# Only the supporting records each page needs, never the whole bundle on individual page visits.
def pagefile(name,keys):
    obj=dict(shared)
    for k in keys:obj[k]=data[k]
    path=Path('docs')/(name+'.json');path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
    print(name, len(path.read_bytes()),'bytes')
pagefile('characters',['characters'])
pagefile('retired',['characters'])
pagefile('npcs',['npcs'])
pagefile('locations',['locations','statusByName'])
pagefile('activities',['activities','members','statusByName'])
pagefile('alumni',['alumni'])
pagefile('relationships',['relationships','statusByName'])
pagefile('living',['living','statusByName'])
pagefile('wanted',['wanted','statusByName'])
pagefile('anniversaries',['anniversaries','birthdays'])

# Final authoritative Taken FCs file; the old standalone job may run first.
# Keep the compact legacy character field names; do not export profiles or notes here.
data['takenFaceclaimCharacters']=[{'faceclaim':r['Faceclaim'],'name':r['Name'],'id':r.get('Character ID',''),'status':r['Status']} for r in data['characters'] if r.get('Faceclaim','').strip() and r.get('Name','').strip()]
fc=dict(shared,characters=data['takenFaceclaimCharacters'],retiredFaceclaims=data['retiredFaceclaims'])
path=Path('docs/takenfcs.json')
path.write_text(json.dumps(fc,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('takenfcs',len(path.read_bytes()),'bytes')
