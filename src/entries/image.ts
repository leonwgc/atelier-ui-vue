import ImageBase from '../Image.vue';
import ImagePreviewGroup from '../ImagePreviewGroup.vue';
export const Image: typeof ImageBase & { PreviewGroup: typeof ImagePreviewGroup } = Object.assign(ImageBase, {
  PreviewGroup: ImagePreviewGroup,
});
export { ImagePreviewGroup };
export type { ImagePreviewConfig, ImageProps } from '../Image.vue';
export type { ImagePreviewGroupProps } from '../ImagePreviewGroup.vue';
