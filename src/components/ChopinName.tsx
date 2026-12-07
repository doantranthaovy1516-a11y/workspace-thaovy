import { Fragment } from "react";

/**
 * Hiển thị tên bằng font Chopin Script.
 * Font này không có chữ "ả" và giấy phép không cho sửa file font, nên chữ "ả" được dựng bằng
 * chữ "a" của Chopin cộng một dấu hỏi đặt chồng lên (xem `.chopin-hoi` trong globals.css).
 * Chữ thật đầy đủ dấu nằm trong `.sr-only` cho trình đọc màn hình, công cụ tìm kiếm và copy.
 */
export function ChopinName({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`chopin ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, index) =>
          char === "ả" ? (
            <span key={index} className="chopin-hoi">
              a
            </span>
          ) : (
            <Fragment key={index}>{char}</Fragment>
          )
        )}
      </span>
    </span>
  );
}
