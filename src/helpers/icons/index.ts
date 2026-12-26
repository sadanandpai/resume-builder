import { AiFillGithub } from 'react-icons/ai';
import { AiFillLinkedin } from 'react-icons/ai';
import { AiOutlineTwitter } from 'react-icons/ai';
import {
  FaBehance,
  FaBlog,
  FaDribbble,
  FaHackerrank,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa';
import {
  SiCodeforces,
  SiDevdotto,
  SiGeeksforgeeks,
  SiGitlab,
  SiKaggle,
  SiMedium,
  SiStackoverflow,
} from 'react-icons/si';
import { SiCodechef } from 'react-icons/si';
import { SiHackerearth } from 'react-icons/si';
import { SiLeetcode } from 'react-icons/si';

export const socialIcons = new Map([
  ['linkedin', AiFillLinkedin],
  ['github', AiFillGithub],
  ['twitter', AiOutlineTwitter],
  ['hackerrank', FaHackerrank],
  ['hackerearth', SiHackerearth],
  ['codechef', SiCodechef],
  ['leetcode', SiLeetcode],
  ['blog', FaBlog],
  ['behance', FaBehance],
  ['dribbble', FaDribbble],
  ['youtube', FaYoutube],
  ['instagram', FaInstagram],
  ['codeforces', SiCodeforces],
  ['dev.to', SiDevdotto],
  ['geeksforgeeks', SiGeeksforgeeks],
  ['gitlab', SiGitlab],
  ['kaggle', SiKaggle],
  ['medium', SiMedium],
  ['stack overflow', SiStackoverflow],
]);
