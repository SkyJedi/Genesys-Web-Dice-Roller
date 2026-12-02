import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import Channel, { POLICY } from './Channel';
import { version } from '../package.json';

describe('the front page', () => {
  let box, root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    box = document.createElement('div');
    document.body.appendChild(box);
    root = createRoot(box);
    act(() => root.render(<Channel setFormChan={() => {}} />));
  });

  afterEach(() => {
    act(() => root.unmount());
    box.remove();
  });

  it('shows the version from package.json', () => {
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(box.querySelector('.version').textContent).toBe(`Version ${version}`);
  });

  it('has a help line and a data line that links to the data policy', () => {
    expect(box.querySelector('.help').textContent).toMatch(/channel name/);
    const data = box.querySelector('.data');
    expect(data.textContent).toMatch(/Delete Channel/);
    expect(data.querySelector('a').getAttribute('href')).toBe(POLICY);
    expect(POLICY).toBe('https://somethingveryclever.com/policies.html#data');
  });
});
