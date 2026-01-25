import { ChangeEvent } from 'react';

export default function checkMobile(e: ChangeEvent) {
  e.preventDefault();
  let value = (e.target as HTMLInputElement).value;
  if (value.length === 1) value = '+7(' + value;
  if (value.length < 3) value = '+7(';
  if (value.substring(0, 3) != '+7(') value = '+7(' + value.substring(2);

  [3, 4, 5, 7, 8, 9, 11, 12, 13, 14].map((index) => {
    if (value[index] && isNaN(Number(value[index]))) value = replaceChar(value, index, '');
  });

  if (value.length > 14) value = value.substring(0, 15);

  if (value.length === 6) return value + ')';
  if (value.length > 6 && value[6] != ')') value = value.substring(0, 6) + ')' + value.substring(6);

  if (value.length === 10) return value + '-';
  if (value.length > 10 && value[10] != '-')
    value = value.substring(0, 10) + '-' + value.substring(10);

  return value;
}
function replaceChar(str: string, index: number, char: string) {
  return str.substring(0, index) + char + str.substring(index + 1);
}
