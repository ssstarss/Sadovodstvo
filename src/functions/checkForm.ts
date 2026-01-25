import show_popup from './show__popup';

export default function checkForm(setPopUpMessage: Function) {
  const mobile_pattern = new RegExp(/\+7\([0-9]{3}\)[0-9]{3}\-[0-9]{4}/);
  const fio = (document.getElementById('request__fio') as HTMLInputElement).value;
  const adress = (document.getElementById('request__adress') as HTMLInputElement).value;
  const mobile = (document.getElementById('request__mobile') as HTMLInputElement).value;
  const message = (document.getElementById('request__message') as HTMLInputElement).value;
  let popUpMessage = '';
  if (message.length < 30) popUpMessage = 'Сообщение не может быть меньше 30 знаков';
  if (!mobile_pattern.test(mobile)) popUpMessage = 'Не корректный номер телефона';
  if (adress.length === 0) popUpMessage = 'Не заполнено поле Адрес';
  if (fio.length === 0) popUpMessage = 'Не заполнено поле ФИО';
  if (popUpMessage === '') return true;
  setPopUpMessage(popUpMessage);
  show_popup(true);
  return false;
}
