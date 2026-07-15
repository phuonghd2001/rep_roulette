import { toast as sonnerToast } from "sonner";

/**
 * Utility wrapper cho Sonner toast
 * Sử dụng để hiển thị thông báo trong ứng dụng
 */

export const toast = {
  /**
   * Hiển thị thông báo thành công
   */
  success: (message: string, description?: string) => {
    sonnerToast.success(message, {
      description,
      duration: 3000,
    });
  },

  /**
   * Hiển thị thông báo lỗi
   */
  error: (message: string, description?: string) => {
    sonnerToast.error(message, {
      description,
      duration: 4000,
    });
  },

  /**
   * Hiển thị thông báo cảnh báo
   */
  warning: (message: string, description?: string) => {
    sonnerToast.warning(message, {
      description,
      duration: 3500,
    });
  },

  /**
   * Hiển thị thông báo thông tin
   */
  info: (message: string, description?: string) => {
    sonnerToast.info(message, {
      description,
      duration: 3000,
    });
  },

  /**
   * Hiển thị thông báo đang tải
   */
  loading: (message: string, description?: string) => {
    return sonnerToast.loading(message, {
      description,
    });
  },

  /**
   * Hiển thị thông báo tùy chỉnh
   */
  message: (message: string, description?: string) => {
    sonnerToast.message(message, {
      description,
      duration: 3000,
    });
  },

  /**
   * Hiển thị promise toast (tự động chuyển đổi trạng thái)
   */
  promise: <T,>(
    promise: Promise<T>,
    options: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    }
  ) => {
    return sonnerToast.promise(promise, options);
  },

  /**
   * Đóng toast theo ID
   */
  dismiss: (toastId?: string | number) => {
    sonnerToast.dismiss(toastId);
  },

  /**
   * Hiển thị toast tùy chỉnh hoàn toàn
   */
  custom: (message: string, options?: any) => {
    return sonnerToast(message, options);
  },
};
