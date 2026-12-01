import Root from '../Typography.vue';
import Text from '../Text.vue';
import Title from '../Title.vue';
import Link from '../Link.vue';
import Paragraph from '../Paragraph.vue';

export const Typography: typeof Root & {
  Text: typeof Text;
  Title: typeof Title;
  Link: typeof Link;
  Paragraph: typeof Paragraph;
} = Object.assign(Root, { Text, Title, Link, Paragraph });
export type TypographyProps = InstanceType<typeof Root>['$props'];
export { Text, Title, Link, Paragraph };
export type {
  CopyableConfig,
  EditableConfig,
  EllipsisConfig,
  TextProps,
  TitleProps,
  ParagraphProps,
  LinkProps,
  TextType,
  TypographyBaseProps,
} from '../internal/typography';
