import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../app/App';
import { modules, units, unitPath, validateCurriculum } from '../content/curriculum';
import { adjacentUnits, lessons, validateLessons } from '../content/lessons';
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
async function open(path:string){render(<MemoryRouter initialEntries={[path]}><App/></MemoryRouter>);await screen.findByRole('heading',{level:1});}
describe('M01 foundation',()=>{
 it('opens the dashboard and navigates to all curriculum entries',async () =>{
  await open('/');
  expect(screen.getByRole('heading',{level:1}).textContent).toContain('Satu perjalanan');
  expect(screen.getByRole('link',{name:'Beranda'}).getAttribute('aria-current')).toBe('page');
  fireEvent.click(screen.getByRole('link',{name:'Jelajahi kurikulum'}));
  expect(screen.getByRole('heading',{level:1}).textContent).toBe('Kurikulum');
  const main=screen.getByRole('main');
  for(const u of units) expect(within(main).getByRole('link',{name:`${u.id} · ${u.title}`}).getAttribute('href')).toBe(unitPath(u));
  expect(document.activeElement).toBe(main);
  expect(document.title).toBe('Kurikulum | Page to Hero');
 });
 it.each(modules)('opens module $id with its own unit links',async m=>{
  await open('/modules/'+m.id);
  expect(screen.getByRole('heading',{level:1}).textContent).toBe(m.title);
  const main=screen.getByRole('main');
  expect(within(main).getByRole('heading',{name:'Unit dalam modul'}).closest('.panel')?.querySelectorAll('.unit-list li')).toHaveLength(m.unitIds.length);
  for(const id of m.unitIds) expect(main.querySelector(`a[href="/learn/${m.id}/${id}"]`)).not.toBeNull();
  expect(document.querySelector(`aside a[href="/modules/${m.id}"]`)?.getAttribute('aria-current')).toBe('page');
 });
 it('starts mobile navigation closed and closes it after choosing a unit',async () =>{
  vi.stubGlobal('matchMedia',(query:string)=>({matches:query.includes('max-width'),addListener:()=>{},removeListener:()=>{},addEventListener:()=>{},removeEventListener:()=>{}}));
  await open('/');
  const toggle=screen.getByRole('button',{name:'Tampilkan kurikulum'});
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByRole('navigation',{name:'Modul dan unit'})).toBeNull();
  fireEvent.click(toggle);
  fireEvent.click(document.querySelector('aside a[href="/learn/01/1.2"]')!);
  await screen.findByRole('heading', {level:1, name: 'HTML Basics'});
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(screen.getByRole('main'));
 });
 it('provides a skip link and a labelled disclosure target',async () =>{
  await open('/');
  expect(screen.getByRole('link',{name:'Lewati ke konten'}).getAttribute('href')).toBe('#main');
  expect(screen.getByRole('main').getAttribute('tabindex')).toBe('-1');
  expect(document.getElementById(screen.getByRole('button',{name:'Sembunyikan kurikulum'}).getAttribute('aria-controls')!)).not.toBeNull();
 });
 it('preserves the canonical inventory',async () =>{expect(validateCurriculum).not.toThrow();expect(modules.map(m=>m.unitIds.length)).toEqual([5,5,6,6,5]);expect(units.every(u=>u.status==='available')).toBe(true);});
 it.each(units)('opens $id directly',async u=>{await open(unitPath(u));expect(screen.getByRole('heading',{level:1}).textContent).toBe(u.title);expect(document.title).toBe(u.title+' | Page to Hero');expect(screen.getByRole('tabpanel').textContent?.length).toBeGreaterThan(100);});
 it.each(['/missing','/modules/99','/learn/01/2.1','/learn/01/1.9'])('handles invalid route %s',async path=>{await open(path);expect(screen.getByRole('heading',{level:1}).textContent).toBe('Alamat ini tidak tersedia');expect(screen.getByRole('link',{name:'Buka kurikulum'})).toBeTruthy();});
 it('navigates from module overview to Unit 1.2',async () =>{await open('/modules/01');fireEvent.click(screen.getByRole('main').querySelector('a[href="/learn/01/1.2"]')!);expect((await screen.findByRole('heading',{level:1, name:'HTML Basics'})).textContent).toBe('HTML Basics');expect(document.querySelector('aside a[href="/learn/01/1.2"]')?.getAttribute('aria-current')).toBe('page');});
 it('toggles the curriculum disclosure',async () =>{await open('/');const button=screen.getByRole('button',{name:'Sembunyikan kurikulum'});const before=button.getAttribute('aria-expanded');fireEvent.click(button);expect(button.getAttribute('aria-expanded')).not.toBe(before);});
});

describe('M02 learning engine',()=>{
 it('has 27 valid lessons and ordered adjacent units',async () =>{
  expect(validateLessons).not.toThrow();
  expect(lessons.map(l=>l.unitId)).toEqual(units.map(u=>u.id));
  expect(adjacentUnits('1.1')).toEqual({previous:undefined,next:units[1]});
  expect(adjacentUnits('1.5')).toEqual({previous:units[3],next:units[5]});
  expect(adjacentUnits('5.5')).toEqual({previous:units[25],next:undefined});
 });
 it('shows only declared tabs and switches with pointer and arrow keys',async () =>{
  await open('/learn/01/1.2');
  const tabs=screen.getAllByRole('tab');
  expect(tabs.map(t=>t.textContent)).toEqual(['Pelajari','Latihan','Tantangan']);
  expect(screen.getByRole('tabpanel').textContent).toContain('HTML menyusun isi halaman');
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('tabpanel').textContent).toContain('Ubah judul HTML');
  fireEvent.keyDown(screen.getByRole('tab',{name:'Latihan'}),{key:'ArrowRight'});
  expect(screen.getByRole('tab',{name:'Tantangan'}).getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('tabpanel').textContent).toContain('Ubah judul dan paragraf');
 });
 it('shows concept practice without an empty editor',async () =>{
  await open('/learn/01/1.1');
  expect(screen.getAllByRole('tab').map(t=>t.textContent)).toEqual(['Pelajari','Latihan']);
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('heading',{name:'Kenali bagian saat membuka web'})).toBeTruthy();
  expect(screen.queryByRole('textbox')).toBeNull();
 });
 it('keeps the lesson URL and selected panel while switching tabs',async () =>{
  await open('/learn/01/1.3');
  fireEvent.click(screen.getByRole('tab',{name:'Latihan'}));
  expect(screen.getByRole('link',{name:/Berikutnya: 1.4/}).getAttribute('href')).toBe('/learn/01/1.4');
  expect(screen.getByRole('tab',{name:'Latihan'}).getAttribute('aria-selected')).toBe('true');
  fireEvent.click(screen.getByRole('link',{name:/Berikutnya: 1.4/}));
  expect(screen.getByRole('heading',{level:1}).textContent).toBe('JavaScript Introduction');
  expect(screen.getAllByRole('tab')).toHaveLength(2);
 });
 it('labels the first and last boundaries without dead links',async () =>{
  await open('/learn/05/5.5');
  expect(screen.getByText('Unit terakhir')).toBeTruthy();
  expect(screen.queryByRole('link',{name:/Berikutnya:/})).toBeNull();
 });
});
