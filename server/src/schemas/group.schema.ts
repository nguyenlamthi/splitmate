import { z } from 'zod';

export const groupPayloadSchema = z.object({
  name: z
    .string({
      required_error: 'Tên nhóm là bắt buộc',
      invalid_type_error: 'Tên nhóm phải là chuỗi ký tự',
    })
    .trim()
    .min(1, 'Tên nhóm không được để trống')
    .max(80, 'Tên nhóm không được vượt quá 80 ký tự'),
});

export type GroupPayload = z.infer<typeof groupPayloadSchema>;

export type ParseGroupResult =
  | { success: true; data: GroupPayload }
  | { success: false; error: string };

/**
 * Validates incoming request body for creating or renaming a Group.
 */
export function parseGroupPayload(body: unknown): ParseGroupResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { success: false, error: 'Dữ liệu gửi lên không hợp lệ' };
  }

  const parsed = groupPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      success: false,
      error: firstIssue?.message ?? 'Dữ liệu nhóm không hợp lệ',
    };
  }

  return { success: true, data: parsed.data };
}
