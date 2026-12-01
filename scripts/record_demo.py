import datetime as dt
import json
from pathlib import Path
import subprocess
import tempfile
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

today=dt.datetime.now(ZoneInfo('Europe/Madrid')).date()
day=today.isoformat()
tomorrow=(today+dt.timedelta(days=1)).isoformat()
def event(id,title,start,end,calendar,date=day):
    return dict(id=id,title=title,date=date,start=start,end=end,calendar=calendar,source='manual',locked=True)
data={'demoAnchor':tomorrow,'priorities':{'uni':3,'work':2,'personal':1},'resolvedChanges':[],'dismissedAlerts':[],
      'events':[event('demo-class','Física computacional',540,660,'uni'),event('demo-lab','Laboratorio de redes',660,720,'uni'),event('seed-7','Reunión de prácticas',900,990,'work'),event('demo-gym','Entrenamiento',1080,1140,'personal'),event('demo-review','Revisión de proyecto',600,690,'work',tomorrow)],
      'tasks':[{'id':'task-redes','title':'Redes','kind':'group','calendar':'uni'},{'id':'task-bd','title':'Bases de datos','kind':'group','calendar':'uni'},{'id':'demo-notes','title':'Repasar apuntes','kind':'task','calendar':'uni','parentId':'task-bd'}]}
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    tmp=Path(tmp)
    browser=pw.chromium.launch(headless=True)
    context=browser.new_context(viewport={'width':1920,'height':1080},device_scale_factor=1,locale='es-ES',timezone_id='Europe/Madrid')
    context.add_init_script("localStorage.setItem('axis-sprint3-v1',"+json.dumps(json.dumps(data,ensure_ascii=False))+");")
    page=context.new_page()
    page.clock.set_fixed_time(dt.datetime.combine(today,dt.time(8,55),ZoneInfo('Europe/Madrid')))
    page.goto('http://127.0.0.1:5173',wait_until='networkidle')
    page.locator('.schedule').wait_for()
    page.evaluate("""() => {const c=document.createElement('div');Object.assign(c.style,{position:'fixed',width:'26px',height:'26px',border:'3px solid #6c4df5',borderRadius:'50%',background:'#b9a7ff55',pointerEvents:'none',zIndex:'2147483647',transform:'translate(-50%,-50%)',left:'80px',top:'80px'});document.body.append(c);document.addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'}); }""")
    frames=[]
    def shot(seconds):
        page.wait_for_timeout(150)
        p=tmp/f'{len(frames):03d}.png'
        page.screenshot(path=str(p),animations='disabled')
        frames.append((p,seconds))
    def click(selector,hold=0):
        loc=page.locator(selector).first
        loc.scroll_into_view_if_needed()
        box=loc.bounding_box()
        if box: page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2,steps=12)
        loc.click()
        if hold: shot(hold)
    def row(title):
        return page.locator('.task-row').filter(has_text=title).first
    shot(15)
    click('[data-action="inbox"]',15)
    click('[data-mail-task="redes-p5"]',10)
    click('#task-form button.primary',12)
    target=row('Informe de la práctica 5')
    target.wait_for()
    task_id=target.locator('[data-task-edit]').get_attribute('data-task-edit')
    for title in ['Analizar resultados','Redactar el informe','Entregar en el campus']:
        row('Informe de la práctica 5').hover()
        click(f'[data-task-add="{task_id}"]')
        page.locator('#task-form input[name="title"]').fill(title)
        shot(3)
        click('#task-form button.primary',3)
    click(f'[data-recommend="{task_id}"]',10)
    click('.proposal [data-action="confirm"]',10)
    shot(12)
    click('[data-action="tasks"]',18)
    context.close()
    browser.close()
    manifest=tmp/'frames.txt'
    manifest.write_text(''.join(f"file '{p}'\nduration {s}\n" for p,s in frames)+f"file '{frames[-1][0]}'\n")
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(manifest),'-vf','fps=30,format=yuv420p','-t','120','-c:v','libx264','-preset','fast','-crf','19','-movflags','+faststart','-an','Axis_Happy_Path.mp4'],check=True)
