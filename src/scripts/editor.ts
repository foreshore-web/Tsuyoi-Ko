import { itemTitle } from '../lib/format';

// Content editor: list add/remove/reorder, image previews, and JSON serialisation on save.
const form = document.querySelector<HTMLFormElement>('[data-editor]');
let seq = 0;
let dirty = false;

function directNodes(el: Element) {
  return Array.from(el.querySelectorAll<HTMLElement>('[data-node]')).filter((n) => n.parentElement?.closest('[data-node]') === el);
}

function read(el: HTMLElement): unknown {
  switch (el.dataset.node) {
    case 'obj': {
      const out: Record<string, unknown> = {};
      for (const n of directNodes(el)) if (n.dataset.key) out[n.dataset.key] = read(n);
      return out;
    }
    case 'arr': {
      const items = Array.from(el.querySelector(':scope > [data-items]')?.children ?? []);
      return items.map((it) => {
        const n = it.querySelector<HTMLElement>('[data-node]');
        return n ? read(n) : null;
      });
    }
    case 'num': return Number((el as HTMLInputElement).value);
    case 'bool': return (el as HTMLInputElement).checked;
    default: return (el as HTMLInputElement).value;
  }
}

function wireItem(item: Element) {
  item.querySelector(':scope > .ed-item__bar [data-remove]')?.addEventListener('click', () => {
    const list = item.parentElement!;
    const next = (item.nextElementSibling ?? item.previousElementSibling) as HTMLElement | null;
    item.remove();
    dirty = true;
    (next?.querySelector<HTMLElement>('summary, [data-remove]') ?? list.closest('[data-node="arr"]')?.querySelector<HTMLElement>('[data-add]'))?.focus();
  });
  item.querySelectorAll<HTMLButtonElement>(':scope > .ed-item__bar [data-move]').forEach((b) => b.addEventListener('click', () => {
    const dir = Number(b.dataset.move);
    const sib = dir < 0 ? item.previousElementSibling : item.nextElementSibling;
    if (!sib) return;
    if (dir < 0) sib.before(item); else sib.after(item);
    dirty = true;
    b.focus();
  }));
}

function wireImages(root: ParentNode) {
  root.querySelectorAll<HTMLSelectElement>('select[data-img]').forEach((sel) => {
    if (sel.dataset.wired) return;
    sel.dataset.wired = '1';
    const wrap = sel.closest('.ed-img')!;
    const file = wrap.querySelector<HTMLInputElement>('input[data-upload]')!;
    const setThumb = (src: string) => {
      let t = wrap.querySelector<HTMLElement>('[data-thumb]')!;
      if (t.tagName !== 'IMG') {
        const img = document.createElement('img');
        img.className = 'ed-img__thumb'; img.alt = ''; img.dataset.thumb = '';
        t.replaceWith(img); t = img;
      }
      if (src) (t as HTMLImageElement).src = src; else (t as HTMLImageElement).removeAttribute('src');
    };
    sel.addEventListener('change', () => {
      const opt = sel.selectedOptions[0];
      if (!opt?.value.startsWith('__upload:')) { file.value = ''; file.removeAttribute('name'); }
      setThumb(opt?.dataset.thumb ?? '');
    });
    file.addEventListener('change', () => {
      const f = file.files?.[0];
      sel.querySelector('option[data-new]')?.remove();
      if (!f) return;
      const uid = `u${Date.now().toString(36)}${++seq}`;
      file.name = `upload:${uid}`;
      const url = URL.createObjectURL(f);
      const opt = new Option(`New upload: ${f.name}`, `__upload:${uid}`, true, true);
      opt.dataset.new = '1'; opt.dataset.thumb = url;
      sel.append(opt);
      setThumb(url);
      dirty = true;
    });
  });
}

if (form) {
  form.querySelectorAll('[data-item]').forEach(wireItem);
  wireImages(form);

  form.addEventListener('click', (e) => {
    const add = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-add]');
    if (!add) return;
    const arr = add.closest<HTMLElement>('[data-node="arr"]')!;
    const tpl = arr.querySelector<HTMLTemplateElement>(':scope > template[data-proto]')!;
    const depth = arr.dataset.depth;
    const html = tpl.innerHTML.replaceAll(`__i${depth}__`, `n${Date.now().toString(36)}${++seq}`);
    const holder = document.createElement('div');
    holder.innerHTML = html;
    const item = holder.firstElementChild!;
    arr.querySelector(':scope > [data-items]')!.append(item);
    wireItem(item);
    wireImages(item);
    dirty = true;
    item.querySelector<HTMLElement>('input:not([type="file"]), textarea, select')?.focus();
  });

  form.addEventListener('input', (e) => {
    dirty = true;
    // Keep the collapsed card's summary in step with its fields.
    const card = (e.target as HTMLElement).closest('details[data-item]');
    const node = card?.querySelector<HTMLElement>('[data-node]');
    if (node) card!.querySelector('[data-title]')!.textContent = itemTitle(read(node), (id) =>
      Array.from(card!.querySelectorAll<HTMLOptionElement>('select[data-key="program"] option')).find((o) => id && o.value === id)?.text);
  });
  // The browser can't point at an invalid field inside a closed card, so open it.
  form.addEventListener('invalid', (e) => {
    for (let d = (e.target as HTMLElement).closest('details'); d; d = d.parentElement!.closest('details')) d.open = true;
  }, true);
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  form.addEventListener('submit', () => {
    const root = form.querySelector<HTMLElement>('[data-root] > [data-node]')!;
    form.querySelector<HTMLInputElement>('input[name="__json"]')!.value = JSON.stringify(read(root));
    dirty = false;
  });
}

export {};
