import parse from 'html-react-parser';

import { withGlobalWrapper } from '../../../.storybook/decorators';
import twigTemplate from './constrains.twig';
import data from '../../00-config/config.design-tokens.yml';
import './constrains.scss';

const settings = {
  title: 'Global/Constrains',
  decorators: [withGlobalWrapper],
  argTypes: {
    gesso: {
      table: {
        disable: true,
      },
    },
  },
};

const Constrains = {
  render: args => parse(twigTemplate(args)),
  args: { ...data },
};

export default settings;
export { Constrains };
