type ClassValue = string | false | null | undefined;

/** 조건부 클래스 이름을 공백으로 이어 붙인다. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
