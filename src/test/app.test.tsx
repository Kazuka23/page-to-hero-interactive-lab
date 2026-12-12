import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../app/App';
import { modules, units, unitPath, validateCurriculum } from '../content/curriculum';
import { adjacentUnits, lessons, validateLessons } from '../content/lessons';
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
function open(path:string){return render(<MemoryRouter initialEntries={[path]}><App/></MemoryRouter>);}
describe('M01 foundation',()=>{
 it('opens the dashboard and navigates to all curriculum entries',()=>{
  open('/');
  expect(screen.getByRole('heading',{level:1}).textContent).toContain('Satu perjalanan');
  expect(screen.getByRole('link',{name:'Beranda'}).getAttribute('aria-current')).toBe('page');
  fireEvent.click(screen.getByRole('link',{name:'Jelajahi kurikulum'}));
  expect(screen.getByRole('heading',{level:1}).textContent).toBe('Kurikulum');
  const main=screen.getByRole('main');
  for(const u of units) expect(within(main).getByRole('link',{name:`${u.id} · ${u.title}`}).getAttribute('href')).toBe(unitPath(u));
  expect(document.activeElement).toBe(main);
  expect(document.title).toBe('Kurikulum | Page to Hero');
 });
 it.each(modules)('opens module $id with its own unit links',m=>{
  open('/modules/'+m.id);
  expect(screen.getByRole('heading',{level:1}).textContent).toBe(m.title);
  const main=screen.getByRole('main');
  expect(within(main).getByRole('heading',{name:'Unit dalam modul'}).closest('.panel')?.querySelectorAll('.unit-list li')).toHaveLength(m.unitIds.length);
  for(const id of m.unitIds) expect(main.querySelector(`a[href="/learn/${m.id}/${id}"]`)).not.toBeNull();
  expect(document.querySelector(`aside a[href="/modules/${m.id}"]`)?.getAttribute('aria-current')).toBe('page');
 });
 it('starts mobile navigation closed and closes it after choosing a unit',()=>{
  vi.stubGlobal('matchMedia',(query:string)=>({matches:query.includes('max-width'),addListener:()=>{},removeListener:()=>{},addEventListener:()=>{},removeEventListener:()=>{}}));
  open('/');
  const toggle=screen.getByRole('button');
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByRole('navigation',{name:'Modul dan unit'})).toBeNull();
  fireEvent.click(toggle);
  fireEvent.click(screen.getByRole('link',{name:'1.2 · HTML Basics'}));
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(screen.getByRole('main'));
 });
 it('provides a skip link and a labelled disclosure target',()=>{
  open('/');
  expect(screen.getByRole('link',{name:'Lewati ke konten'}).getAttribute('href')).toBe('#main');
  expect(screen.getByRole('main').getAttribute('tabindex')).toBe('-1');
  expect(document.getElementById(screen.getByRole('button').getAttribute('aria-controls')!)).not.toBeNull();
 });
 it('preserves the canonical inventory',()=>{expect(validateCurriculum).not.toThrow();expect(modules.map(m=>m.unitIds.length)).toEqual([5,5,6,6,5]);expect(units.filter(u=>u.status==='available').map(u=>u.id)).toEqual(['1.1','1.2','1.3','1.4','1.5']);});
 it.each(units)('opens $id directly',u=>{open(unitPath(u));expect(screen.getByRole('heading',{level:1}).textContent).toBe(u.title);if(u.moduleId==='01') expect(screen.getByRole('tabpanel').textContent?.length).toBeGreaterThan(100);else expect(screen.getByRole('heading',{level:2,name:/belum tersedia/i})).toBeTruthy();});
 it.each(['/missing','/modules/99','/learn/01/2.1','/learn/01/1.9'])('handles invalid route %s',path=>{open(path);expect(screen.getByRole('heading',{level:1}).textContent).toBe('Alamat ini tidak tersedia');expect(screen.getByRole('link',{name:'Buka kurikulum'})).toBeTruthy();});
 it('navigates from module overview to Unit 1.2',()=>{open('/modules/01');fireEvent.click(screen.getAllByRole('link',{name:'1.2 · HTML Basics'}).at(-1)!);expect(screen.getByRole('heading',{level:1}).textContent).toBe('HTML Basics');expect(screen.getByRole('link',{name:/1.2 · HTML BasicsSedang dibuka/}).getAttribute('aria-current')).toBe('page');});
 it('toggles the curriculum disclosure',()=>{open('/');const button=screen.getByRole('button');const before=button.getAttribute('aria-expanded');fireEvent.click(button);expect(button.getAttribute('aria-expanded')).not.toBe(before);});
});

describe('M02 learning engine',()=>{
 it('has five valid Module 01 lessons and ordered adjacent units',()=>{
  expect(validateLessons).not.toThrow();
  expect(lessons.map(l=>l.unitId)).toEqual(['1.1','1.2','1.3','1.4','1.5']);
  expect(adjacentUnits('1.1')).toEqual({previous:undefined,next:units[1]});
  expect(adjacentUnits('1.5')).toEqual({previous:units[3],next:units[5]});
  expect(adjacentUnits('5.5')).toEqual({previous:units[25],next:undefined});
 });
 it('shows only declared tabs and switches with pointer and arrow keys',()=>{
  open('/learn/01/1.2');
  const tabs=screen.getAllByRole('tab');
  expect(tabs.map(t=>t.textContent)).toEqual(['Pelajari','Latihan','Tantangan']);
  expect(screen.getByRole('tabpanel').textContent).toContain('HTML menyusun isi halaman');
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('tabpanel').textContent).toContain('Ubah judul HTML');
  fireEvent.keyDown(screen.getByRole('tab',{name:'Latihan'}),{key:'ArrowRight'});
  expect(screen.getByRole('tab',{name:'Tantangan'}).getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('tabpanel').textContent).toContain('Ubah judul dan paragraf');
 });
 it('shows concept practice without an empty editor',()=>{
  open('/learn/01/1.1');
  expect(screen.getAllByRole('tab').map(t=>t.textContent)).toEqual(['Pelajari','Latihan']);
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('heading',{name:'Kenali bagian saat membuka web'})).toBeTruthy();
  expect(screen.queryByRole('textbox')).toBeNull();
 });
 it('keeps the lesson URL and selected panel while switching tabs',()=>{
  open('/learn/01/1.3');
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('link',{name:/Berikutnya: 1.4/}).getAttribute('href')).toBe('/learn/01/1.4');
  expect(screen.getByRole('tab',{name:'Latihan'}).getAttribute('aria-selected')).toBe('true');
  fireEvent.click(screen.getByRole('link',{name:/Berikutnya: 1.4/}));
  expect(screen.getByRole('heading',{level:1}).textContent).toBe('JavaScript Introduction');
  expect(screen.getAllByRole('tab')).toHaveLength(2);
 });
 it('labels the first and last boundaries without dead links',()=>{
  open('/learn/05/5.5');
  expect(screen.getByText('Unit terakhir')).toBeTruthy();
  expect(screen.queryByRole('link',{name:/Berikutnya:/})).toBeNull();
 });
});
