// Student forms: the age picks the class and hides classes and times the kid is not eligible for.
document.querySelectorAll<HTMLFormElement>('[data-kid-form]').forEach((form) => {
  const age = form.querySelector<HTMLInputElement>('[data-age]')!;
  const program = form.querySelector<HTMLSelectElement>('[data-program]')!;
  const hint = form.querySelector<HTMLElement>('[data-age-hint]')!;
  const times = Array.from(form.querySelectorAll<HTMLElement>('label[data-min]'));
  const fits = (el: HTMLElement) => Number(age.value) >= Number(el.dataset.min) && Number(age.value) <= Number(el.dataset.max);

  const update = (pick: boolean) => {
    const options = Array.from(program.options);
    const eligible = options.filter(fits);
    if (pick && eligible.length && !eligible.includes(program.selectedOptions[0])) eligible[0].selected = true;
    // With no match (say age 15) every class stays available, so staff can still place the kid.
    for (const o of options) o.hidden = o.disabled = eligible.length > 0 && !eligible.includes(o) && !o.selected;
    // A time that is already ticked stays visible, so nothing is dropped or kept out of sight.
    for (const t of times) t.hidden = !(age.value && (fits(t) || !eligible.length)) && !t.querySelector('input')!.checked;
    hint.textContent = !age.value ? 'Enter an age to see the classes that fit.' : eligible.length ? '' : 'No class covers this age, so all are listed.';
  };
  age.addEventListener('input', () => update(true));
  update(false);
});

export {};
