export type DropzoneRejectionCode = "file-invalid-type" | "file-too-large" | "too-many-files";
export type DropzoneRejection = { file: File; code: DropzoneRejectionCode; message: string };

export function validateFiles(
  files: File[],
  {
    accept,
    maxSize,
    multiple,
    maxFiles,
  }: {
    accept?: string;
    maxSize?: number;
    multiple: boolean;
    maxFiles?: number;
  },
) {
  const accepted: File[] = [];
  const rejected: DropzoneRejection[] = [];
  const patterns =
    accept
      ?.split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean) ?? [];
  const limit = multiple ? maxFiles : 1;
  for (const file of files) {
    const type = file.type.toLowerCase();
    if (
      patterns.length &&
      !patterns.some((pattern) =>
        pattern.startsWith(".")
          ? file.name.toLowerCase().endsWith(pattern)
          : pattern.endsWith("/*")
            ? type.startsWith(pattern.slice(0, -1))
            : type === pattern,
      )
    ) {
      rejected.push({ file, code: "file-invalid-type", message: "文件类型不符合要求" });
    } else if (maxSize !== undefined && file.size > maxSize) {
      rejected.push({
        file,
        code: "file-too-large",
        message: `文件超过 ${maxSize.toLocaleString()} 字节的限制`,
      });
    } else if (limit !== undefined && accepted.length >= limit) {
      rejected.push({ file, code: "too-many-files", message: `每次最多选择 ${limit} 个文件` });
    } else {
      accepted.push(file);
    }
  }
  return { accepted, rejected };
}
