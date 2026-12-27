import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, it } from 'vitest';
import Links from './Links';
import type { ProfileBasics } from '@/templates/components/types';

function editorWith(profiles: ProfileBasics['profiles']) {
  let saved: ProfileBasics = { profiles };
  function Editor() {
    const [basics, setBasics] = useState(saved);
    return (
      <Links
        basicTabs={basics}
        onChangeHandler={(value, key) => {
          saved = { ...basics, [key]: value };
          setBasics(saved);
        }}
      />
    );
  }
  return { Editor, saved: () => saved };
}

it('defaults to icons and updates the saved preference when toggled', async () => {
  const { Editor, saved } = editorWith([]);
  const user = userEvent.setup();
  const view = render(<Editor />);
  const toggle = screen.getByRole('switch', { name: 'Show URLs beside social icons' });
  expect(toggle).not.toBeChecked();
  await user.click(toggle);
  expect(saved().socialLinksDisplay).toBe('icons-and-url');
  view.unmount();
  render(<Editor />);
  expect(screen.getByRole('switch')).toBeChecked();
  await user.click(screen.getByRole('switch'));
  expect(saved().socialLinksDisplay).toBe('icons');
});

it('keeps imported links and lets users add, edit and remove extra profiles', async () => {
  const imported = { network: 'Portfolio', username: 'me', url: 'https://example.org' };
  const { Editor, saved } = editorWith([imported]);

  const user = userEvent.setup();
  const view = render(<Editor />);
  expect(screen.getByLabelText('Portfolio')).toHaveValue(imported.url);
  const field = screen.getByRole('combobox', { name: 'Platform' });
  const add = screen.getByRole('button', { name: 'Add profile' });
  await user.type(field, ' GitHub ');
  expect(add).toBeDisabled();
  await user.clear(field);
  await user.type(field, 'My site');
  const url = screen.getByLabelText('Profile URL');
  expect(add).toBeDisabled();
  await user.type(url, 'https://example.com/me');
  await user.click(add);
  expect(url).toHaveValue('');
  expect(field).toHaveValue('');
  await user.click(field);
  await user.click(screen.getByRole('option', { name: 'Codeforces' }));
  expect(add).toBeDisabled();
  await user.type(url, 'https://example.net/me');
  await user.click(add);
  await user.type(screen.getByLabelText('Codeforces'), '/new');
  await user.type(screen.getByLabelText('LinkedIn'), 'https://example.edu/me');

  view.unmount();
  render(<Editor />);
  expect(screen.getByLabelText('My site')).toHaveValue('https://example.com/me');
  await user.click(screen.getByRole('button', { name: 'Remove My site' }));
  expect(screen.queryByLabelText('My site')).not.toBeInTheDocument();
  expect(screen.getByLabelText('Codeforces')).toHaveValue('https://example.net/me/new');
  expect(screen.getByLabelText('LinkedIn')).toHaveValue('https://example.edu/me');
  expect(saved().profiles).toContainEqual(imported);
});
