import Tag from '../Tag.vue';
export { Tag };
export type TagProps = InstanceType<typeof Tag>['$props'];
export type TagVariant = NonNullable<TagProps['variant']>;
