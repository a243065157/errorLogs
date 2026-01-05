/*
 * @Author: dagu
 * @Description: 剪贴板工具函数
 */

/**
 * 从剪贴板读取图片
 * @returns 图片的 base64 字符串或 null
 */
export const getImageFromClipboard = (): string | null => {
  try {
    if (!(window as any).require) {
      return null;
    }
    const { clipboard } = (window as any).require('electron');
    const image = clipboard.readImage();
    if (image.isEmpty()) {
      return null;
    }
    return image.toDataURL();
  } catch (error) {
    console.error('读取剪贴板图片失败:', error);
    return null;
  }
};

/**
 * 将图片写入剪贴板
 * @param imageDataUrl 图片的 base64 字符串
 * @returns 是否成功
 */
export const writeImageToClipboard = (imageDataUrl: string): boolean => {
  try {
    if (!(window as any).require) {
      return false;
    }
    const { clipboard, nativeImage } = (window as any).require('electron');
    const image = nativeImage.createFromDataURL(imageDataUrl);
    if (image.isEmpty()) {
      return false;
    }
    clipboard.writeImage(image);
    return true;
  } catch (error) {
    console.error('写入剪贴板图片失败:', error);
    return false;
  }
};
