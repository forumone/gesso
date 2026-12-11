import parse from 'html-react-parser';

import { withGlobalWrapper } from '../../../.storybook/decorators';
import twigTemplate from './breakpoints.twig';
import data from '../../00-config/config.design-tokens.yml';
import './breakpoints.scss';

const settings = {
  title: 'Global/Breakpoints',
  decorators: [withGlobalWrapper],
  argTypes: {
    gesso: {
      table: {
        disable: true,
      },
    },
  },
};

const Breakpoints = {
  render: args => parse(twigTemplate(args)),
  args: { ...data },
};

export default settings;
export { Breakpoints };
