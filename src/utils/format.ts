// 2桁に揃える処理
export const toTwoDigits = (num: number) => String(num).padStart(2, '0')
