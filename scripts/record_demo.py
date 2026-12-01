"""Continuous, silent recording of one real Axis happy path."""
import datetime as dt
import json
from pathlib import Path
import subprocess
import tempfile
import time
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

today = dt.datetime.now(ZoneInfo('Europe/Madrid')).date()
tomorrow = today + dt.timedelta(days=1)
monday = today - dt.timedelta(days=today.weekday())
def event(id, title, start, end, calendar, date, locked=False):
    return dict(id=id, title=title, date=date.isoformat(), start=start, end=end,
                calendar=calendar, source='manual', locked=locked)

# Real application with isolated, deterministic demo data. Leave tomorrow at 17:00 free.
events = [
    event('class', 'Física computacional', 540, 660, 'uni', today, True),
    event('lab', 'Laboratorio de redes', 660, 720, 'uni', today, True),
    event('seed-7', 'Reunión de prácticas', 900, 990, 'work', today, True),
    event('gym', 'Entrenamiento', 1080, 1140, 'personal', today),
    event('review', 'Revisión de proyecto', 600, 690, 'work', tomorrow, True),
]
for i in range(7):
    date = monday + dt.timedelta(days=i)
    if date in (today, tomorrow):
        continue
    if i < 5:
        events.extend([
            event(f'class-{i}', ['Termodinámica','Redes','Programación','Física','Machine Learning'][i], 540, 660, 'uni', date, True),
            event(f'work-{i}', 'Prácticas', 840, 990, 'work', date, True),
        ])
    if i in (0, 2, 4, 5):
        events.append(event(f'personal-{i}', 'Tiempo personal', 1080, 1140, 'personal', date))
data = {
    'demoAnchor': today.isoformat(), 'priorities': {'uni':3,'work':2,'personal':1},
    'resolvedChanges': [], 'dismissedAlerts': [], 'events': events,
    'tasks': [
        {'id':'task-redes','title':'Redes','kind':'group','calendar':'uni'},
        {'id':'task-bd','title':'Bases de datos','kind':'group','calendar':'uni','collapsed':True},
        {'id':'demo-notes','title':'Repasar apuntes','kind':'task','calendar':'uni','parentId':'task-bd'},
    ]
}

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    tmp = Path(tmp)
    browser = pw.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width':1600,'height':900},
        device_scale_factor=1, locale='es-ES', timezone_id='Europe/Madrid',
        record_video_dir=str(tmp), record_video_size={'width':1600,'height':900})
    context.add_init_script("localStorage.setItem('axis-sprint3-v1',"+json.dumps(json.dumps(data,ensure_ascii=False))+");")
    page = context.new_page()
    page.set_default_timeout(12000)
    page.clock.set_fixed_time(dt.datetime.combine(today,dt.time(8,55),ZoneInfo('Europe/Madrid')))
    page.goto('http://127.0.0.1:5173',wait_until='networkidle')
    page.locator('.schedule').wait_for()
    page.evaluate("""() => {
      const cursor=document.createElement('div');
      Object.assign(cursor.style,{position:'fixed',width:'24px',height:'24px',border:'2px solid #7356df',borderRadius:'50%',background:'#b9a7ff55',pointerEvents:'none',zIndex:'2147483647',transform:'translate(-50%,-50%)',left:'80px',top:'80px',boxShadow:'0 0 0 2px #ffffffbb'});
      document.body.append(cursor);
      document.addEventListener('mousemove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
      document.addEventListener('mousedown',()=>{cursor.style.scale='0.8'});
      document.addEventListener('mouseup',()=>{cursor.style.scale='1'});
    }""")
    start = time.monotonic()
    pos = (80,80)
    def until(seconds):
        page.wait_for_timeout(max(0,(start+seconds-time.monotonic())*1000))
    def move(x,y):
        global pos
        old_x, old_y = pos
        for i in range(1,17):
            t=i/16
            smooth=t*t*(3-2*t)
            page.mouse.move(old_x+(x-old_x)*smooth,old_y+(y-old_y)*smooth)
            page.wait_for_timeout(16)
        pos=(x,y)
    def point(locator, scroll=True):
        locator=locator.first
        if scroll:
            locator.scroll_into_view_if_needed()
        box=locator.bounding_box()
        if not box:
            raise RuntimeError('Element not visible')
        move(box['x']+box['width']/2,box['y']+box['height']/2)
        return locator
    def click(selector):
        loc=page.locator(selector) if isinstance(selector,str) else selector
        point(loc).click()
        page.wait_for_timeout(200)
    def highlight(locator, active=True):
        locator.first.evaluate("(el, active) => { el.style.outline=active?'3px solid #8a71ed':''; el.style.outlineOffset=active?'3px':''; }",active)
    def state():
        return page.evaluate("JSON.parse(localStorage.getItem('axis-sprint3-v1'))")
    # 00–10: context. 10–35: one personal commitment by natural language.
    until(10)
    click('#axel-message')
    page.locator('#axel-message').press_sequentially('He quedado a tomar un café mañana a las 17:00',delay=100)
    until(20)
    click('#axel-form button')
    proposal=page.locator('.proposal')
    proposal.wait_for()
    highlight(proposal)
    until(27)
    click('.proposal [data-action="confirm"]')
    coffee=next(e for e in state()['events'] if 'café' in e['title'].lower())
    assert coffee['date']==tomorrow.isoformat() and coffee['start']==1020 and coffee['calendar']=='personal'
    coffee_event=page.locator('[data-event="'+coffee['id']+'"]')
    coffee_event.scroll_into_view_if_needed()
    highlight(coffee_event)
    until(35)

    # 35–56: one new assignment, with date and estimated duration imported.
    click('nav [data-action="inbox"]')
    mail=page.locator('.mail-card').filter(has_text='Informe de la práctica 5').first
    mail.scroll_into_view_if_needed()
    highlight(mail)
    until(44)
    click('[data-mail-task="redes-p5"]')
    page.locator('#task-form').wait_for()
    until(50)
    click('#task-form button.primary')
    task=next(t for t in state()['tasks'] if t.get('mailId')=='redes-p5')
    assert task['estimate']==180 and task['parentId']=='task-redes'
    target=page.locator('.task-row').filter(has_text='Informe de la práctica 5').first
    target.wait_for()
    highlight(target)
    until(56)

    # 56–76: one recommendation, one confirmation. No detour into subtasks.
    click('[data-recommend="'+task['id']+'"]')
    page.locator('.proposal').wait_for()
    highlight(page.locator('.proposal'))
    until(66)
    click('.proposal [data-action="confirm"]')
    session=next(e for e in state()['events'] if e.get('taskId')==task['id'])
    assert session['end']-session['start']==120
    session_event=page.locator('[data-event="'+session['id']+'"]')
    session_event.scroll_into_view_if_needed()
    highlight(session_event)
    until(76)

    # 76–90: show the outcome; 3 hours pending, 2 reserved, 1 still to reserve.
    click('nav [data-action="tasks"]')
    target=page.locator('.task-row').filter(has_text='Informe de la práctica 5').first
    target.scroll_into_view_if_needed()
    highlight(target)
    point(target.locator('.task-planning'))
    print('Final planning:',target.locator('.task-planning').inner_text(),flush=True)
    assert 'sin reservar' in target.locator('.task-planning').inner_text()
    until(90)
    video=page.video
    context.close()
    raw=Path(video.path())
    browser.close()
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(raw),
        '-vf','scale=1920:1080:flags=lanczos,fps=30,format=yuv420p',
        '-t','90','-c:v','libx264','-preset','fast','-crf','19','-movflags','+faststart',
        '-an','Axis_Happy_Path.mp4'],check=True)
    print('Created Axis_Happy_Path.mp4',flush=True)
