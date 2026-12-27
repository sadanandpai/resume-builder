import { useState } from 'react';
import {
  Autocomplete,
  Button,
  FormControlLabel,
  FormHelperText,
  IconButton,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { BsGlobe, BsTrash } from 'react-icons/bs';
import { socialIcons } from '@/helpers/icons';
import type { IProfiles } from '@/stores/basic.interface';
import type { ProfileBasics } from '@/templates/components/types';

const recommended = [
  'LinkedIn',
  'Twitter',
  'Github',
  'Hackerrank',
  'HackerEarth',
  'CodeChef',
  'Leetcode',
  'Blog',
  'Behance',
  'Dribbble',
  'YouTube',
  'Instagram',
];
const suggestions = [
  'Codeforces',
  'Dev.to',
  'GeeksforGeeks',
  'GitLab',
  'Kaggle',
  'Medium',
  'Scaler',
  'Stack Overflow',
];
const normalize = (name: string) => name.trim().toLowerCase();

const Links = ({
  basicTabs,
  onChangeHandler,
}: {
  basicTabs: ProfileBasics;
  onChangeHandler: (value: IProfiles[] | 'icons' | 'icons-and-url', key: string) => void;
}) => {
  const [platform, setPlatform] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const profiles = basicTabs.profiles ?? [];
  const extra = profiles.filter(
    (profile) => !recommended.some((name) => normalize(name) === normalize(profile.network))
  );
  const taken = new Set([
    ...recommended.map(normalize),
    ...extra.map((profile) => normalize(profile.network)),
  ]);

  const urlField = (label: string, profile?: IProfiles) => (
    <TextField
      key={label}
      label={label}
      fullWidth
      variant="filled"
      value={profile?.url ?? ''}
      onChange={(event) => {
        const url = event.target.value;
        onChangeHandler(
          profile
            ? profiles.map((item) => (item === profile ? { ...item, url } : item))
            : [...profiles, { network: normalize(label), username: '', url }],
          'profiles'
        );
      }}
    />
  );

  return (
    <>
      {recommended.map((name) =>
        urlField(
          name,
          profiles.find((profile) => normalize(profile.network) === normalize(name))
        )
      )}
      {extra.map((profile, index) => (
        <Stack key={index} direction="row" sx={{ alignItems: 'center' }} spacing={1}>
          {urlField(profile.network || 'Other profile', profile)}
          <IconButton
            aria-label={`Remove ${profile.network || 'other profile'}`}
            onClick={() =>
              onChangeHandler(
                profiles.filter((item) => item !== profile),
                'profiles'
              )
            }
          >
            <BsTrash />
          </IconButton>
        </Stack>
      ))}
      <Autocomplete
        freeSolo
        value={null}
        options={suggestions.filter((name) => !taken.has(normalize(name)))}
        inputValue={platform}
        onInputChange={(_, value) => setPlatform(value)}
        renderOption={({ key, ...props }, option) => {
          const Icon = socialIcons.get(normalize(option)) ?? BsGlobe;
          return (
            <li key={key} {...props}>
              <Icon aria-hidden style={{ marginRight: 8 }} />
              {option}
            </li>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Platform"
            variant="filled"
            helperText="Choose a platform or type a custom name."
          />
        )}
      />
      <TextField
        label="Profile URL"
        type="url"
        variant="filled"
        fullWidth
        value={profileUrl}
        onChange={(event) => setProfileUrl(event.target.value)}
      />
      <Button
        type="button"
        disabled={!platform.trim() || !profileUrl.trim() || taken.has(normalize(platform))}
        onClick={() => {
          onChangeHandler(
            [...profiles, { network: platform.trim(), username: '', url: profileUrl.trim() }],
            'profiles'
          );
          setPlatform('');
          setProfileUrl('');
        }}
      >
        Add profile
      </Button>
      <div>
        <FormControlLabel
          control={
            <Switch
              checked={basicTabs.socialLinksDisplay === 'icons-and-url'}
              onChange={(_event, checked) =>
                onChangeHandler(checked ? 'icons-and-url' : 'icons', 'socialLinksDisplay')
              }
            />
          }
          label="Show URLs beside social icons"
        />
        <FormHelperText>
          Display readable URLs on your resume, including printed copies.
        </FormHelperText>
      </div>
    </>
  );
};

export default Links;
